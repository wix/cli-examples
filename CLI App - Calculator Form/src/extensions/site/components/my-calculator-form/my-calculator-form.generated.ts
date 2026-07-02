/**
 * THIS FILE IS AUTO-GENERATED
 * Changes to this file will be overwritten during the next build/sync.
 * To make changes, update the source code or use the my-calculator-form.extension.ts file
 */

import type { EditorElement } from '@wix/react-component-schema';

export const editorElement = {
  "selector": ".calculator-form",
  "displayName": "My Calculator Form",
  "data": {
    "title": {
      "displayName": "Title",
      "dataType": "text",
      "text": {}
    },
    "whatItDoes": {
      "displayName": "What It Does",
      "dataType": "text",
      "text": {}
    },
    "fields": {
      "displayName": "Fields",
      "dataType": "arrayItems",
      "arrayItems": {
        "data": {
          "items": {
            "id": {
              "displayName": "Id",
              "dataType": "text",
              "text": {}
            },
            "label": {
              "displayName": "Label",
              "dataType": "text",
              "text": {}
            },
            "placeholder": {
              "displayName": "Placeholder",
              "dataType": "text",
              "text": {}
            }
          }
        }
      }
    },
    "submitLabel": {
      "displayName": "Submit Label",
      "dataType": "text",
      "text": {}
    },
    "resultsHeading": {
      "displayName": "Results Heading",
      "dataType": "text",
      "text": {}
    },
    "totalLabel": {
      "displayName": "Total Label",
      "dataType": "text",
      "text": {}
    },
    "startOverLabel": {
      "displayName": "Start Over Label",
      "dataType": "text",
      "text": {}
    },
    "direction": {
      "displayName": "Direction",
      "dataType": "direction"
    },
    "a11y": {
      "displayName": "Accessibility",
      "dataType": "a11y",
      "a11y": {
        "attributes": [
          "tabIndex",
          "ariaLevel",
          "ariaExpanded",
          "ariaDisabled",
          "ariaAtomic",
          "ariaHidden",
          "ariaBusy",
          "ariaAutocomplete",
          "ariaPressed",
          "ariaHaspopup",
          "ariaRelevant",
          "role",
          "ariaLive",
          "ariaCurrent",
          "ariaLabel",
          "ariaRoledescription",
          "ariaDescribedby",
          "ariaLabelledby",
          "ariaErrormessage",
          "ariaOwns",
          "ariaControls",
          "tag",
          "ariaMultiline",
          "ariaInvalid"
        ]
      }
    }
  },
  "elements": {
    "intro": {
      "elementType": "inlineElement",
      "inlineElement": {
        "selector": ".intro",
        "displayName": "Intro",
        "behaviors": {
          "removable": true,
          "selectable": false
        },
        "cssProperties": {
          "background": {},
          "borderTop": {},
          "borderBottom": {},
          "borderInlineStart": {},
          "borderInlineEnd": {},
          "paddingTop": {},
          "paddingBottom": {},
          "paddingInlineStart": {},
          "paddingInlineEnd": {},
          "borderStartStartRadius": {},
          "borderStartEndRadius": {},
          "borderEndStartRadius": {},
          "borderEndEndRadius": {},
          "boxShadow": {},
          "display": {
            "display": {
              "displayValues": [
                "none",
                "flex"
              ]
            }
          },
          "gap": {
            "defaultValue": "0.5rem"
          }
        },
        "elements": {
          "title": {
            "elementType": "inlineElement",
            "inlineElement": {
              "selector": ".title",
              "displayName": "Title",
              "behaviors": {
                "removable": true,
                "selectable": false
              },
              "cssProperties": {
                "font": {
                  "defaultValue": "600 1.375rem/1.3 system-ui,sans-serif"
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
                  "defaultValue": "#0f172a"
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
          "whatItDoes": {
            "elementType": "inlineElement",
            "inlineElement": {
              "selector": ".what-it-does",
              "displayName": "What It Does",
              "behaviors": {
                "removable": true,
                "selectable": false
              },
              "cssProperties": {
                "font": {
                  "defaultValue": "400 0.875rem/1.5 system-ui,sans-serif"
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
                  "defaultValue": "#64748b"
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
          }
        }
      }
    },
    "fieldLabel": {
      "elementType": "inlineElement",
      "inlineElement": {
        "selector": ".field-label",
        "displayName": "Field Label",
        "behaviors": {
          "removable": true,
          "selectable": false
        },
        "cssProperties": {
          "font": {
            "defaultValue": "500 0.875rem/1.4 system-ui,sans-serif"
          },
          "lineHeight": {},
          "letterSpacing": {},
          "textDecorationLine": {},
          "textTransform": {},
          "textAlign": {},
          "textShadow": {},
          "color": {
            "defaultValue": "#334155"
          },
          "display": {
            "display": {
              "displayValues": [
                "none",
                "inline"
              ]
            }
          }
        }
      }
    },
    "numberInput": {
      "elementType": "inlineElement",
      "inlineElement": {
        "selector": ".number-input",
        "displayName": "Number Input",
        "behaviors": {
          "removable": true,
          "selectable": false
        },
        "cssProperties": {
          "background": {
            "defaultValue": "#f8fafc"
          },
          "borderTop": {
            "defaultValue": "1px solid #e2e8f0"
          },
          "borderBottom": {
            "defaultValue": "1px solid #e2e8f0"
          },
          "borderInlineStart": {
            "defaultValue": "1px solid #e2e8f0"
          },
          "borderInlineEnd": {
            "defaultValue": "1px solid #e2e8f0"
          },
          "paddingTop": {
            "defaultValue": "0.625rem"
          },
          "paddingBottom": {
            "defaultValue": "0.625rem"
          },
          "paddingInlineStart": {
            "defaultValue": "0.875rem"
          },
          "paddingInlineEnd": {
            "defaultValue": "0.875rem"
          },
          "borderStartStartRadius": {
            "defaultValue": "8px"
          },
          "borderStartEndRadius": {
            "defaultValue": "8px"
          },
          "borderEndStartRadius": {
            "defaultValue": "8px"
          },
          "borderEndEndRadius": {
            "defaultValue": "8px"
          },
          "boxShadow": {},
          "display": {
            "display": {
              "displayValues": [
                "none",
                "inline"
              ]
            }
          }
        },
        "states": {
          "hover": {
            "displayName": "Hover",
            "className": "number-input--hover",
            "pseudoClass": "hover"
          },
          "focus": {
            "displayName": "Focus",
            "className": "number-input--focus",
            "pseudoClass": "focus"
          },
          "disabled": {
            "displayName": "Disabled",
            "className": "number-input--disabled",
            "pseudoClass": "disabled"
          },
          "invalid": {
            "displayName": "Invalid",
            "className": "number-input--invalid",
            "pseudoClass": "invalid"
          }
        }
      }
    },
    "submitButton": {
      "elementType": "inlineElement",
      "inlineElement": {
        "selector": ".submit-button",
        "displayName": "Submit Button",
        "behaviors": {
          "removable": true,
          "selectable": false
        },
        "cssProperties": {
          "background": {
            "defaultValue": "#6366f1"
          },
          "borderTop": {
            "defaultValue": "none"
          },
          "borderBottom": {
            "defaultValue": "none"
          },
          "borderInlineStart": {
            "defaultValue": "none"
          },
          "borderInlineEnd": {
            "defaultValue": "none"
          },
          "paddingTop": {
            "defaultValue": "0.625rem"
          },
          "paddingBottom": {
            "defaultValue": "0.625rem"
          },
          "paddingInlineStart": {
            "defaultValue": "1.25rem"
          },
          "paddingInlineEnd": {
            "defaultValue": "1.25rem"
          },
          "borderStartStartRadius": {
            "defaultValue": "8px"
          },
          "borderStartEndRadius": {
            "defaultValue": "8px"
          },
          "borderEndStartRadius": {
            "defaultValue": "8px"
          },
          "borderEndEndRadius": {
            "defaultValue": "8px"
          },
          "boxShadow": {},
          "display": {
            "display": {
              "displayValues": [
                "none",
                "inlineBlock"
              ]
            }
          },
          "font": {
            "defaultValue": "600 1rem/1.5 system-ui,sans-serif"
          },
          "lineHeight": {},
          "letterSpacing": {},
          "textDecorationLine": {},
          "textTransform": {},
          "textAlign": {},
          "textShadow": {},
          "color": {
            "defaultValue": "#ffffff"
          }
        },
        "states": {
          "hover": {
            "displayName": "Hover",
            "className": "submit-button--hover",
            "pseudoClass": "hover"
          },
          "focus": {
            "displayName": "Focus",
            "className": "submit-button--focus",
            "pseudoClass": "focus"
          },
          "disabled": {
            "displayName": "Disabled",
            "className": "submit-button--disabled",
            "pseudoClass": "disabled"
          }
        }
      }
    },
    "resultsHeading": {
      "elementType": "inlineElement",
      "inlineElement": {
        "selector": ".results-heading",
        "displayName": "Results Heading",
        "behaviors": {
          "removable": true,
          "selectable": false
        },
        "cssProperties": {
          "font": {
            "defaultValue": "600 1.125rem/1.3 system-ui,sans-serif"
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
            "defaultValue": "#0f172a"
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
    "totalLabel": {
      "elementType": "inlineElement",
      "inlineElement": {
        "selector": ".total-label",
        "displayName": "Total Label",
        "behaviors": {
          "removable": true,
          "selectable": false
        },
        "cssProperties": {
          "font": {
            "defaultValue": "500 0.875rem/1.4 system-ui,sans-serif"
          },
          "lineHeight": {},
          "letterSpacing": {},
          "textDecorationLine": {},
          "textTransform": {},
          "textAlign": {},
          "textShadow": {},
          "color": {
            "defaultValue": "#64748b"
          },
          "display": {
            "display": {
              "displayValues": [
                "none",
                "inline"
              ]
            }
          }
        }
      }
    },
    "totalValue": {
      "elementType": "inlineElement",
      "inlineElement": {
        "selector": ".total-value",
        "displayName": "Total Value",
        "behaviors": {
          "removable": true,
          "selectable": false
        },
        "cssProperties": {
          "background": {},
          "borderTop": {},
          "borderBottom": {},
          "borderInlineStart": {},
          "borderInlineEnd": {},
          "paddingTop": {},
          "paddingBottom": {},
          "paddingInlineStart": {},
          "paddingInlineEnd": {},
          "borderStartStartRadius": {},
          "borderStartEndRadius": {},
          "borderEndStartRadius": {},
          "borderEndEndRadius": {},
          "boxShadow": {},
          "display": {
            "display": {
              "displayValues": [
                "none",
                "block"
              ]
            }
          },
          "font": {
            "defaultValue": "600 2rem/1.2 system-ui,sans-serif"
          },
          "lineHeight": {},
          "letterSpacing": {},
          "textDecorationLine": {},
          "textTransform": {},
          "textAlign": {},
          "textShadow": {},
          "color": {
            "defaultValue": "#0f172a"
          }
        }
      }
    },
    "startOverButton": {
      "elementType": "inlineElement",
      "inlineElement": {
        "selector": ".start-over-button",
        "displayName": "Start Over Button",
        "behaviors": {
          "removable": true,
          "selectable": false
        },
        "cssProperties": {
          "background": {
            "defaultValue": "#ffffff"
          },
          "borderTop": {
            "defaultValue": "1px solid #e2e8f0"
          },
          "borderBottom": {
            "defaultValue": "1px solid #e2e8f0"
          },
          "borderInlineStart": {
            "defaultValue": "1px solid #e2e8f0"
          },
          "borderInlineEnd": {
            "defaultValue": "1px solid #e2e8f0"
          },
          "paddingTop": {
            "defaultValue": "0.625rem"
          },
          "paddingBottom": {
            "defaultValue": "0.625rem"
          },
          "paddingInlineStart": {
            "defaultValue": "1.25rem"
          },
          "paddingInlineEnd": {
            "defaultValue": "1.25rem"
          },
          "borderStartStartRadius": {
            "defaultValue": "8px"
          },
          "borderStartEndRadius": {
            "defaultValue": "8px"
          },
          "borderEndStartRadius": {
            "defaultValue": "8px"
          },
          "borderEndEndRadius": {
            "defaultValue": "8px"
          },
          "boxShadow": {},
          "display": {
            "display": {
              "displayValues": [
                "none",
                "inlineBlock"
              ]
            }
          },
          "font": {
            "defaultValue": "600 1rem/1.5 system-ui,sans-serif"
          },
          "lineHeight": {},
          "letterSpacing": {},
          "textDecorationLine": {},
          "textTransform": {},
          "textAlign": {},
          "textShadow": {},
          "color": {
            "defaultValue": "#334155"
          }
        },
        "states": {
          "hover": {
            "displayName": "Hover",
            "className": "start-over-button--hover",
            "pseudoClass": "hover"
          },
          "focus": {
            "displayName": "Focus",
            "className": "start-over-button--focus",
            "pseudoClass": "focus"
          },
          "disabled": {
            "displayName": "Disabled",
            "className": "start-over-button--disabled",
            "pseudoClass": "disabled"
          }
        }
      }
    }
  },
  "cssProperties": {
    "background": {
      "defaultValue": "#ffffff"
    },
    "borderTop": {
      "defaultValue": "1px solid #e2e8f0"
    },
    "borderBottom": {
      "defaultValue": "1px solid #e2e8f0"
    },
    "borderInlineStart": {
      "defaultValue": "1px solid #e2e8f0"
    },
    "borderInlineEnd": {
      "defaultValue": "1px solid #e2e8f0"
    },
    "paddingTop": {
      "defaultValue": "1.5rem"
    },
    "paddingBottom": {
      "defaultValue": "1.5rem"
    },
    "paddingInlineStart": {
      "defaultValue": "1.5rem"
    },
    "paddingInlineEnd": {
      "defaultValue": "1.5rem"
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
    "boxShadow": {
      "defaultValue": "0 2px 8px rgba(15,23,42,0.06),0 0 1px rgba(15,23,42,0.08)"
    },
    "display": {
      "display": {
        "displayValues": [
          "none",
          "block"
        ]
      }
    }
  },
  "cssCustomProperties": {}
} as EditorElement;
