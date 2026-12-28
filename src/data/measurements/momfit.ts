export const cluster = { nodes: 3, controlPlane: 1, workers: 2 } as const;

export const podRecovery = {
  unit: '초',
  condition: 'replica 1개인 Pod를 삭제한 뒤 복구까지. 이 사이 HTTP 503 구간 발생',
  rows: [
    { target: 'Backend', value: 14 },
    { target: 'Chatbot', value: 11 },
  ],
} as const;

export const restore = { mysqlTables: 18, qdrantPoints: 31 } as const;
