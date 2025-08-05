import { registerBlockType } from "@wordpress/blocks";
import { useBlockProps, InspectorControls } from "@wordpress/block-editor";
import {
  PanelBody,
  SelectControl,
  CheckboxControl,
} from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import icons from "../../icons.js";
import "./main.css";

registerBlockType("udemy-plus/header-tools", {
  icon: {
    src: icons.primary,
  },
  edit({ attributes, setAttributes }) {
    const { showAuth } = attributes;

    const blockProps = useBlockProps();

    return (
      <>
        <InspectorControls>
          <PanelBody>
            <SelectControl
              label={__("Show Login/>Register Link", "Udemy-link")}
              value={showAuth}
              options={[
                {
                  label: __("No", "udemy-plus"),
                  value: false,
                },
                {
                  label: __("Yes", "udemy-plus"),
                  value: true,
                },
              ]}
              onChange={(newVal) =>
                setAttributes({ showAuth: newVal === "true" })
              }
            />
          </PanelBody>
          <CheckboxControl
            label={__("Show Login/Register Link", "Udemy-link")}
            help={
              showAuth
                ? __("Showing Link", "udmey-plus")
                : __("Hiding Link", "udmey-plus")
            }
            checked={showAuth}
            onChange={(showAuth) => setAttributes({ showAuth })}
          />
        </InspectorControls>
        <div {...blockProps}>
          {showAuth && (
            <a className="signin-link open-modal" href="#">
              <div className="signin-icon">
                <i className="bi bi-person-circle"></i>
              </div>
              <div className="signin-text">
                <small>Hello, Sign in</small>
                My Account
              </div>
            </a>
          )}
        </div>
      </>
    );
  },
});
