import { registerBlockType } from "@wordpress/blocks";
import {
  useBlockProps,
  InspectorControls,
  PanelColorSettings,
} from "@wordpress/block-editor";
import { __ } from "@wordpress/i18n"; //实现本地化翻译
import block from "./block.json";
import icons from "../../icons";
import "./main.css";

// namespace/block-name: 这个是区块的唯一标识符。namespace 是你的命名空间（一般是插件名或主题名），block-name 是你的区块名称。
// title: 区块的标题，用户在编辑器中看到的名称。
// icon: 区块的图标。你可以使用内建的 Dashicon 图标，也可以使用自定义的 SVG 图标。
// category: 区块所属的分类。比如，common、widgets、embed 等。
// attributes: 定义区块的属性。属性是区块的数据，可以是字符串、数字、布尔值、数组等。
// edit: 定义编辑模式下的渲染函数，用户在编辑器中看到的内容。
// save: 定义保存模式下的渲染函数，用户在前端看到的内容。
registerBlockType(block.name, {
  icon: icons.primary,
  edit({ attributes, setAttributes }) {
    const { bgColor, textColor } = attributes;
    const blockProps = useBlockProps({
      style: {
        "background-color": bgColor,
        color: textColor,
      },
    });

    return (
      <>
        <InspectorControls>
          <PanelColorSettings
            title={__("Color")}
            colorSettings={[
              {
                label: __("Background Color", "udemy-plus"),
                value: bgColor,
                onChange: (newVal) => setAttributes({ bgColor: newVal }),
              },
              {
                label: __("Test Color", "udemy-plus"),
                value: textColor,
                onChange: (newVal) => setAttributes({ textColor: newVal }),
              },
            ]}
          />
        </InspectorControls>
        <div {...blockProps}>
          <h1>Search: Your search term here</h1>
          <form>
            <input type="text" placeholder="Search" />
            <div className="btn-wrapper">
              <button
                type="submit"
                style={{ "background-color": bgColor, color: textColor }}
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </>
    );
  },
});
