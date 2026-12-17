
const PATH = '/orders/{order_sn}';
export const ENDPOINTS = [{ method: 'GET', path: PATH, fields: ['order_sn', 'tracking_number', 'phone'] }];
export const SAMPLE_ORDER = {
  order_sn: 'DEMO-ORDER-001',
  tracking_number: 'DEMO-TRACK-001',
  recipient_address: { phone: '0900000000' }
};

export function checkPacking(order) {
  return {
    legacy: /^\d{10}$/.test(order.recipient_address?.phone ?? ''),
    byIds: order.order_sn === SAMPLE_ORDER.order_sn && order.tracking_number === SAMPLE_ORDER.tracking_number
  };
}

export const PRESETS = [
  ['base.yaml', 'ก่อนเปลี่ยน'],
  ['mask.yaml', '1 · ปิดบังเบอร์'],
  ['remove.yaml', '2 · ลบฟิลด์เบอร์'],
  ['deprecate.yaml', '3 · ประกาศเลิกใช้เส้นทางเดิม'],
  ['tracking.yaml', '4 · เปลี่ยนชนิดเลขจัดส่ง']
];

function spec({ phone = true, deprecated = false, tracking = 'string' } = {}) {
  return [
    '# Simplified fictional API for the workshop, not an actual Shopee specification.',
    'openapi: 3.0.3',
    'info: {title: Marketplace packing demo, version: 1.0.0}',
    'paths:',
    '  ' + PATH + ':',
    '    get:',
    '      operationId: getOrder',
    ...(deprecated ? ['      deprecated: true', "      x-sunset: '2027-06-01'"] : []),
    '      parameters:',
    '        - {name: order_sn, in: path, required: true, schema: {type: string}}',
    '      responses:',
    "        '200':",
    '          description: Order details',
    '          content:',
    '            application/json:',
    '              schema:',
    '                type: object',
    '                properties:',
    '                  order_sn: {type: string}',
    '                  tracking_number: {type: ' + tracking + '}',
    '                  recipient_address:',
    ...(phone ? ['                    type: object', '                    properties:', '                      phone: {type: string}'] : ['                    type: object']),
    ''
  ].join('\n');
}

export const SPECS = {
  'base.yaml': spec(),
  'mask.yaml': spec(),
  'remove.yaml': spec({ phone: false }),
  'deprecate.yaml': spec({ deprecated: true }),
  'tracking.yaml': spec({ tracking: 'number' })
};

export const USAGE = [
  ['เครื่องมือแพ็กแบบเดิม', 'order_sn'],
  ['เครื่องมือแพ็กแบบเดิม', 'phone'],
  ['เครื่องมือแพ็กแบบใหม่', 'order_sn'],
  ['เครื่องมือแพ็กแบบใหม่', 'tracking_number'],
  ['หน้ารายการออเดอร์', 'order_sn']
].map(([app, field]) => ({ app, method: 'GET', path: PATH, field }));
