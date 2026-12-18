/**
 * @file
 *
 * Records the README's hero film: a person's note in Live Preview with its address properties shown as map
 * links under the properties, the home address moved to another city, the link following it at once, and the
 * address moved back.
 *
 * It writes PNG frames and a manifest into `demo-films/address-follows/` through `startFilm()`, and
 * `npm run capture:films` then encodes them into `images/films/` with `encode-demo-films`. The frames are
 * ignored by git; the GIF, the MP4 and the poster are committed.
 *
 * **The note is the demo vault's own `Materials/01 Address links/Ada Example.md`**, the note the first store
 * screenshot shows, so the film and the screenshots tell the same story. The edit goes through
 * `processFrontMatter`, which is what the Properties panel and Source mode end in, so the film shows the
 * plugin reacting to a property change rather than a re-render it was asked for.
 *
 * **The film ends on the frame it began with**, so the GIF does not jump when it repeats: the address is
 * written back to the value it started with, because `encode-demo-films --loop=fail` refuses a film whose
 * last frame differs from its first.
 *
 * Excluded from `npm run test:integration` by its file name, and routed by file to the
 * `capture-films:desktop` project in `scripts/vitest-config.ts`.
 */

import { startFilm } from '@mnaoumov/obsidian-dev-toolkit/demo-films/film-recorder';
import { join } from 'node:path';
import process from 'node:process';
import { setTimeout as sleepInNode } from 'node:timers/promises';
import {
  applyObsidianTheme,
  captureObsidianScreenshot,
  evalInObsidian,
  pollInObsidian,
  readPngDimensions
} from 'obsidian-integration-testing';
import { getTemporaryVault } from 'obsidian-integration-testing/vitest-global-setup-plugin';
import {
  beforeAll,
  describe,
  expect,
  it
} from 'vitest';

import type { StageInput } from '../test-helpers/screenshot-stages.test.helper.ts';

import {
  areAllLinksResolved,
  pollStage,
  startStage
} from '../test-helpers/screenshot-stages.test.helper.ts';

/**
 * The README film shape: 1200x720 CSS pixels, shown at width 600.
 */
const WIDTH_IN_PIXELS = 1200;
const HEIGHT_IN_PIXELS = 720;

const FILMS_DIRECTORY = join(process.cwd(), 'demo-films');
const FILM_NAME = 'address-follows';

const NOTE_PATH = 'Materials/01 Address links/Ada Example.md';
const LINK_SELECTOR = '.workspace-split.mod-root .address-map-links-block .address-map-links-link';

/**
 * The work address links `city` to the London place note, whose `title` property is `City of London`.
 */
const WORK_QUERY = '10 Downing Street, City of London, United Kingdom';

const ORIGINAL_HOME = { city: 'Paris', country: 'France' } as const;
const MOVED_HOME = { city: 'Lisbon', country: 'Portugal' } as const;

const WAIT_TIMEOUT_IN_MILLISECONDS = 60_000;
const POLL_INTERVAL_IN_MILLISECONDS = 250;

/**
 * A render settle: a poll can say the state behind a frame has arrived, never that its pixels have.
 */
const SETTLE_DELAY_IN_MILLISECONDS = 1200;

/**
 * The height of the caption bar `encode-demo-films` draws over the bottom of a desktop frame, in CSS pixels.
 */
const CAPTION_BAR_HEIGHT_IN_PIXELS = 48;

interface HomeAddress {
  readonly city: string;
  readonly country: string;
}

beforeAll(async () => {
  await applyObsidianTheme({ theme: 'dark', vaultPath: vaultPath() });
  await evalInObsidian({
    async callback({ app, captionBarHeightInPixels, lib: { useVaultConfig } }): Promise<void> {
      /*
       * The encoder draws each caption in a bar over the bottom of the frame. The app is laid out above it, so
       * the caption never covers the status bar or the end of the note.
       */
      const band = `${String(captionBarHeightInPixels)}px`;
      activeDocument.querySelector<HTMLElement>(':scope .app-container')?.setCssStyles({ height: `calc(100% - ${band})` });
      activeDocument.querySelector<HTMLElement>(':scope .status-bar')?.setCssStyles({ bottom: band });
      // Each note opens with its own `# H1`, so the inline title would print its name twice. Set
      // through the harness rather than `vault.setConfig`, so a late `vault.reloadConfig` cannot undo it before the shots.
      await useVaultConfig({ values: { showInlineTitle: false } });
      app.updateInlineTitleDisplay();
      // No frame is about the right sidebar.
      app.workspace.rightSplit.collapse();
    },
    input: { captionBarHeightInPixels: CAPTION_BAR_HEIGHT_IN_PIXELS },
    vaultPath: vaultPath()
  });
  await pollInObsidian({
    intervalInMilliseconds: POLL_INTERVAL_IN_MILLISECONDS,
    poll: areAllLinksResolved,
    timeoutInMilliseconds: WAIT_TIMEOUT_IN_MILLISECONDS,
    timeoutMessage: 'the metadata cache never resolved every note',
    until: (isResolved: boolean): boolean => isResolved,
    vaultPath: vaultPath()
  });
});

describe('desktop demo film', () => {
  it('address-follows - the map link follows the address properties as they change', async () => {
    const shown = await pollInObsidian({
      input: { stage: 'live-preview' } satisfies StageInput,
      intervalInMilliseconds: POLL_INTERVAL_IN_MILLISECONDS,
      poll: pollStage,
      start: startStage,
      timeoutInMilliseconds: WAIT_TIMEOUT_IN_MILLISECONDS,
      timeoutMessage: 'Ada Example never showed its two map links in Live Preview',
      until: (result: string): boolean => result === 'live-preview',
      vaultPath: vaultPath()
    });
    expect(shown).toBe('live-preview');
    expect(await waitForLinks([WORK_QUERY, 'Paris, France'])).toHaveLength(2);

    const film = await startFilm({ filmsFolder: FILMS_DIRECTORY, name: FILM_NAME, theme: 'dark' });

    await film.shot(await shoot(), { caption: 'Address properties show as map links under the properties', hold: 2.5 });

    await setHomeAddress(MOVED_HOME);
    expect(await waitForLinks([WORK_QUERY, 'Lisbon, Portugal'])).toHaveLength(2);
    await film.shot(await shoot(), { caption: 'Change the address, and the link follows: nothing is stored in the note', hold: 3 });

    await setHomeAddress(ORIGINAL_HOME);
    expect(await waitForLinks([WORK_QUERY, 'Paris, France'])).toHaveLength(2);
    await film.shot(await shoot(), { caption: 'Address properties show as map links under the properties', hold: 0.5 });

    const manifest = await film.finish();
    expect(manifest.frames).toHaveLength(3);
  });
});

/**
 * Writes the sample note's home address through `processFrontMatter`, as an edit in the Properties panel or
 * Source mode ends.
 *
 * @param homeAddress - The new home address.
 */
async function setHomeAddress(homeAddress: HomeAddress): Promise<void> {
  await evalInObsidian({
    async callback({ app, city, country, notePath }): Promise<void> {
      const note = app.vault.getFileByPath(notePath);
      if (!note) {
        throw new Error('The sample note is missing.');
      }
      await app.fileManager.processFrontMatter(note, (frontmatter: Record<string, unknown>) => {
        frontmatter['homeAddress'] = { city, country };
      });
    },
    input: { city: homeAddress.city, country: homeAddress.country, notePath: NOTE_PATH },
    vaultPath: vaultPath()
  });
}

async function shoot(): Promise<Uint8Array> {
  const bytes = await captureObsidianScreenshot({
    heightInPixels: HEIGHT_IN_PIXELS,
    vaultPath: vaultPath(),
    widthInPixels: WIDTH_IN_PIXELS
  });

  expect(readPngDimensions(bytes)).toStrictEqual({
    heightInPixels: HEIGHT_IN_PIXELS,
    widthInPixels: WIDTH_IN_PIXELS
  });

  return bytes;
}

function vaultPath(): string {
  return getTemporaryVault().path;
}

/**
 * Waits until the open note's map links read exactly the given queries, then lets the frame settle.
 *
 * @param expectedQueries - The link texts, in order.
 * @returns The link texts shown.
 */
async function waitForLinks(expectedQueries: readonly string[]): Promise<string[]> {
  const expected = JSON.stringify(expectedQueries);
  const texts = await pollInObsidian({
    input: { linkSelector: LINK_SELECTOR },
    intervalInMilliseconds: POLL_INTERVAL_IN_MILLISECONDS,
    poll({ linkSelector }): string[] {
      // The sample note's authoring property says nothing about the plugin, so it is kept out of every frame.
      for (const el of activeDocument.querySelectorAll<HTMLElement>(':scope .metadata-property[data-property-key="obsidian-dev-toolkit"]')) {
        el.hide();
      }
      return [...activeDocument.querySelectorAll(linkSelector)].map((el) => el.textContent);
    },
    timeoutInMilliseconds: WAIT_TIMEOUT_IN_MILLISECONDS,
    timeoutMessage: `the map links never read ${expected}`,
    until: (shownTexts: string[]): boolean => JSON.stringify(shownTexts) === expected,
    vaultPath: vaultPath()
  });
  await sleepInNode(SETTLE_DELAY_IN_MILLISECONDS);
  return texts;
}
