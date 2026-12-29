
/* KHOA BLOCKS - COLOUR MODULE */

(function () {
  'use strict';

  if (!window.Blockly) {
    console.error('Khoa Blocks: Blockly chưa được tải!');
    return;
  }

  const Blockly = window.Blockly;

  // Đăng ký các khối Colour
  const colourBlocks = {
    khoa_colour_set: {
      message0: 'đặt màu %1',
      args0: [
        {
          type: 'input_value',
          name: 'COLOUR',
          check: 'Colour'
        }
      ],
      previousStatement: null,
      nextStatement: null,
      colour: 20,
      tooltip: 'Đặt màu hiện tại.',
      helpUrl: ''
    },

    khoa_colour_picker: {
      message0: 'màu %1',
      args0: [
        {
          type: 'field_colour',
          name: 'COLOUR',
          colour: '#ff0000'
        }
      ],
      output: 'Colour',
      colour: 20,
      tooltip: 'Chọn một màu bất kỳ.'
    },

    khoa_colour_random: {
      message0: 'màu ngẫu nhiên',
      output: 'Colour',
      colour: 20,
      tooltip: 'Tạo một màu ngẫu nhiên.'
    },

    khoa_colour_rgb: {
      message0: 'màu RGB đỏ %1 xanh lá %2 xanh dương %3',
      args0: [
        { type: 'input_value', name: 'RED', check: 'Number' },
        { type: 'input_value', name: 'GREEN', check: 'Number' },
        { type: 'input_value', name: 'BLUE', check: 'Number' }
      ],
      output: 'Colour',
      colour: 20,
      tooltip: 'Tạo màu từ ba thành phần RGB.'
    },

    khoa_colour_blend: {
      message0: 'pha màu %1 và %2 tỉ lệ %3',
      args0: [
        { type: 'input_value', name: 'COLOUR1', check: 'Colour' },
        { type: 'input_value', name: 'COLOUR2', check: 'Colour' },
        { type: 'input_value', name: 'RATIO', check: 'Number' }
      ],
      output: 'Colour',
      colour: 20,
      tooltip: 'Trộn hai màu với nhau.'
    }
  };

  Blockly.common.defineBlocksWithJsonArray(
    Object.entries(colourBlocks).map(([type, block]) => ({
      type,
      ...block
    }))
  );

  // Đăng ký bộ sinh mã JavaScript
  const js = Blockly.JavaScript;

  if (js) {
    js.forBlock = js.forBlock || {};

    js.forBlock['khoa_colour_picker'] = block =>
      [JSON.stringify(block.getFieldValue('COLOUR')), js.ORDER_ATOMIC];

    js.forBlock['khoa_colour_random'] = () =>
      ['"#" + Math.floor(Math.random()*16777215).toString(16).padStart(6,"0")', js.ORDER_ATOMIC];

    js.forBlock['khoa_colour_rgb'] = block => {
      const r = js.valueToCode(block, 'RED', js.ORDER_NONE) || '0';
      const g = js.valueToCode(block, 'GREEN', js.ORDER_NONE) || '0';
      const b = js.valueToCode(block, 'BLUE', js.ORDER_NONE) || '0';
      return [`"rgb(" + [${r},${g},${b}].map(v => Math.max(0,Math.min(255,Number(v)||0))).join(",") + ")"`, js.ORDER_ATOMIC];
    };

    js.forBlock['khoa_colour_blend'] = block => {
      const c1 = js.valueToCode(block, 'COLOUR1', js.ORDER_NONE) || '"#000000"';
      const c2 = js.valueToCode(block, 'COLOUR2', js.ORDER_NONE) || '"#ffffff"';
      const ratio = js.valueToCode(block, 'RATIO', js.ORDER_NONE) || '0.5';

      return [
        `(function(a,b,t){
          const x=parseInt(a.slice(1),16), y=parseInt(b.slice(1),16);
          t=Math.max(0,Math.min(1,Number(t)||0));
          return "#" + [16,8,0].map(s=>Math.round(((x>>s)&255)*(1-t)+((y>>s)&255)*t).toString(16).padStart(2,"0")).join("");
        })(${c1},${c2},${ratio})`,
        js.ORDER_FUNCTION_CALL
      ];
    };

    js.forBlock['khoa_colour_set'] = block => {
      const colour = js.valueToCode(block, 'COLOUR', js.ORDER_NONE) || '"#000000"';
      return `if (typeof setColour === "function") setColour(${colour});\n`;
    };
  }

  console.log('Khoa Blocks: Colour module loaded!');
})();

