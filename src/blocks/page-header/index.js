import { registerBlockType } from "@wordpress/blocks";
import {
  useBlockProps,
  RichText,
  InspectorControls,
} from "@wordpress/block-editor";
import { PanelBody, ToggleControl } from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import icons from "../../icons.js";
import "./main.css";

registerBlockType("udemy-plus/page-header", {
  icon: icons.primary,
  edit({ attributes, setAttributes }) {
    const { content, showCategory } = attributes;
    const blockProps = useBlockProps();

    return (
      <>
        <InspectorControls>
          <PanelBody title={__("General", "udemy-plus")}>
            <ToggleControl
              label={__("Show Category", "udmey-plus")}
              __nextHasNoMarginBottom
              checked={showCategory}
              help={
                showCategory
                  ? __("Category Shown", "udemy-plus")
                  : __("Custom Content Shown", "udemy-plus")
              }
              onChange={(showCategory) => setAttributes({ showCategory })}
            />
          </PanelBody>
        </InspectorControls>
        <div {...blockProps}>
          <div className="inner-page-header">
            {showCategory ? (
              <h1>{__("Category: Some Category", "udemy-plus")}</h1>
            ) : (
              <RichText
                className="page-header"
                tagName="h1"
                placeholder={__("Enter Heading", "udemy-plus")}
                allowedFormats={["core/bold", "core/italic"]}
                value={content}
                onChange={(newVal) => setAttributes({ content: newVal })}
              />
            )}
          </div>
        </div>
      </>
    );
  },
});
