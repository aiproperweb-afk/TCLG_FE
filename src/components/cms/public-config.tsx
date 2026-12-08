/**
 * The Puck configuration used to show published pages. It holds only what is
 * needed to render; the editor adds its controls on top of it.
 *
 * Keep the block list and props in step with the backend allow-list
 * (`validators/cmsDocument.schema.js` → BLOCKS).
 */
import type { ComponentConfig, Config } from '@puckeditor/core';
import type { ReactElement } from 'react';
import { CardBlock, FlexBlock, GridBlock, SectionBlock } from './blocks/containers';
import {
  ButtonBlock,
  DividerBlock,
  HeadingBlock,
  IconBlock,
  ImageBlock,
  ListBlock,
  RichTextBlock,
  SpacerBlock,
  TextBlock,
} from './blocks/elements';
import { SiteSectionBlock } from './blocks/SiteSectionBlock';

// Site sections bring their own page-wide layout, so slots refuse them.
const slot = { content: { type: 'slot' as const, disallow: ['SiteSection'] } };

/** Rich text must be declared here too, so <Render> turns the stored HTML into elements. */
export const RICH_TEXT_OPTIONS = {
  heading: { levels: [2, 3, 4] as (2 | 3 | 4)[] },
  code: false,
  codeBlock: false,
  horizontalRule: false,
} as const;

const richText = { text: { type: 'richtext' as const, options: RICH_TEXT_OPTIONS } };

/** `inline` stops Puck adding wrapper elements, so the editor and the site match. */
function block<Props extends object>(
  Component: (props: Props) => ReactElement | null,
  fields?: ComponentConfig['fields'],
): ComponentConfig {
  return {
    inline: true,
    ...(fields ? { fields } : {}),
    // The stored props were validated by the API before they were saved.
    render: (props) => <Component {...(props as unknown as Props)} />,
  };
}

export const publicConfig: Config = {
  components: {
    Section: block(SectionBlock, slot),
    Grid: block(GridBlock, slot),
    Flex: block(FlexBlock, slot),
    Card: block(CardBlock, slot),
    Spacer: block(SpacerBlock),
    Divider: block(DividerBlock),
    Heading: block(HeadingBlock),
    Text: block(TextBlock),
    RichText: block(RichTextBlock, richText as ComponentConfig['fields']),
    List: block(ListBlock),
    Icon: block(IconBlock),
    Button: block(ButtonBlock),
    Image: block(ImageBlock),
    SiteSection: block(SiteSectionBlock),
  },
};
