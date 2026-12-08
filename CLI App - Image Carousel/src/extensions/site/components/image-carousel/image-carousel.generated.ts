/**
 * THIS FILE IS AUTO-GENERATED — DO NOT EDIT.
 * It contains the `editorElement` portion of the manifest, automatically derived from your component's
 * source code, prop types, and CSS rules.
 * Update your source code and run `npx wix build && npx wix generate manifest` to regenerate it.
 * If you need to override specific manifest values (sizing, layout, etc.),
 * you can do so in image-carousel.extension.ts.
 */

import type { EditorElement } from '@wix/react-component-schema';

export const editorElement = {
  "selector": ".image-carousel",
  "displayName": "Image Carousel",
  "data": {
    "carouselId": {
      "displayName": "Carousel Id",
      "dataType": "text",
      "text": {}
    }
  },
  "elements": {
    "carouselTitle": {
      "elementType": "inlineElement",
      "inlineElement": {
        "selector": ".carousel-title",
        "displayName": "Carousel Title",
        "behaviors": {
          "removable": true,
          "selectable": false
        },
        "cssProperties": {
          "font": {
            "defaultValue": "bold 28px/1.25 sans-serif"
          },
          "lineHeight": {},
          "letterSpacing": {},
          "textDecorationLine": {},
          "textTransform": {},
          "textAlign": {
            "defaultValue": "start"
          },
          "textShadow": {},
          "color": {
            "defaultValue": "#ffffff"
          },
          "marginTop": {
            "defaultValue": "0"
          },
          "marginBottom": {
            "defaultValue": "0"
          },
          "marginInlineStart": {
            "defaultValue": "0"
          },
          "marginInlineEnd": {
            "defaultValue": "0"
          },
          "display": {
            "display": {
              "displayValues": [
                "none",
                "block"
              ]
            }
          }
        }
      }
    },
    "carouselDescription": {
      "elementType": "inlineElement",
      "inlineElement": {
        "selector": ".carousel-description",
        "displayName": "Carousel Description",
        "behaviors": {
          "removable": true,
          "selectable": false
        },
        "cssProperties": {
          "font": {
            "defaultValue": "normal 14px/1.5 sans-serif"
          },
          "lineHeight": {},
          "letterSpacing": {},
          "textDecorationLine": {},
          "textTransform": {},
          "textAlign": {
            "defaultValue": "start"
          },
          "textShadow": {},
          "color": {
            "defaultValue": "#ffffff"
          },
          "display": {
            "display": {
              "displayValues": [
                "none",
                "block"
              ]
            }
          },
          "marginTop": {
            "defaultValue": "0"
          },
          "marginBottom": {
            "defaultValue": "0"
          },
          "marginInlineStart": {
            "defaultValue": "0"
          },
          "marginInlineEnd": {
            "defaultValue": "0"
          },
          "background": {},
          "borderTop": {},
          "borderBottom": {},
          "borderInlineStart": {},
          "borderInlineEnd": {},
          "paddingTop": {
            "defaultValue": "0"
          },
          "paddingBottom": {
            "defaultValue": "0"
          },
          "paddingInlineStart": {
            "defaultValue": "0"
          },
          "paddingInlineEnd": {
            "defaultValue": "0"
          },
          "borderStartStartRadius": {},
          "borderStartEndRadius": {},
          "borderEndStartRadius": {},
          "borderEndEndRadius": {},
          "boxShadow": {},
          "width": {},
          "height": {},
          "overflow": {},
          "mixBlendMode": {
            "defaultValue": "normal"
          }
        }
      }
    },
    "carouselButton": {
      "elementType": "inlineElement",
      "inlineElement": {
        "selector": ".carousel-button",
        "displayName": "Carousel Button",
        "behaviors": {
          "removable": true,
          "selectable": false
        },
        "cssProperties": {
          "font": {
            "defaultValue": "500 14px/1.5 sans-serif"
          },
          "lineHeight": {},
          "letterSpacing": {},
          "textDecorationLine": {
            "defaultValue": "none"
          },
          "textTransform": {},
          "textAlign": {},
          "textShadow": {},
          "color": {
            "defaultValue": "#162d3d"
          },
          "display": {
            "display": {
              "displayValues": [
                "none",
                "inlineBlock"
              ]
            }
          },
          "marginTop": {
            "defaultValue": "4px"
          },
          "marginBottom": {},
          "marginInlineStart": {},
          "marginInlineEnd": {},
          "background": {
            "defaultValue": "#ffffff"
          },
          "borderTop": {},
          "borderBottom": {},
          "borderInlineStart": {},
          "borderInlineEnd": {},
          "paddingTop": {
            "defaultValue": "6px"
          },
          "paddingBottom": {
            "defaultValue": "6px"
          },
          "paddingInlineStart": {
            "defaultValue": "18px"
          },
          "paddingInlineEnd": {
            "defaultValue": "18px"
          },
          "borderStartStartRadius": {
            "defaultValue": "18px"
          },
          "borderStartEndRadius": {
            "defaultValue": "18px"
          },
          "borderEndStartRadius": {
            "defaultValue": "18px"
          },
          "borderEndEndRadius": {
            "defaultValue": "18px"
          },
          "boxShadow": {},
          "width": {},
          "height": {},
          "overflow": {},
          "mixBlendMode": {
            "defaultValue": "normal"
          }
        },
        "states": {
          "hover": {
            "displayName": "Hover",
            "className": "carousel-button--hover",
            "pseudoClass": "hover"
          }
        }
      }
    }
  },
  "cssProperties": {
    "background": {
      "defaultValue": "#162d3d"
    },
    "borderTop": {},
    "borderBottom": {},
    "borderInlineStart": {},
    "borderInlineEnd": {},
    "paddingTop": {
      "defaultValue": "0"
    },
    "paddingBottom": {
      "defaultValue": "0"
    },
    "paddingInlineStart": {
      "defaultValue": "0"
    },
    "paddingInlineEnd": {
      "defaultValue": "0"
    },
    "borderStartStartRadius": {
      "defaultValue": "12px"
    },
    "borderStartEndRadius": {
      "defaultValue": "12px"
    },
    "borderEndStartRadius": {
      "defaultValue": "12px"
    },
    "borderEndEndRadius": {
      "defaultValue": "12px"
    },
    "boxShadow": {},
    "overflow": {
      "defaultValue": "hidden"
    },
    "mixBlendMode": {
      "defaultValue": "normal"
    }
  },
  "cssCustomProperties": {}
} as EditorElement;
