import type { Task } from '../types/task';

export const generateSampleTasks = (): Task[] => {
  const now = Date.now();

  return [
    {
      id: 'sample-1',
      content: '긴급하고 중요한 일 - 프로젝트 마감',
      quadrant: 'do_first',
      isCompleted: false,
      createdAt: now,
      order: now,
    },
    {
      id: 'sample-2',
      content: '중요하지만 긴급하지 않음 - 장기 계획 수립',
      quadrant: 'schedule',
      isCompleted: false,
      createdAt: now + 1,
      order: now + 1,
    },
    {
      id: 'sample-3',
      content: '긴급하지만 덜 중요함 - 이메일 회신',
      quadrant: 'delegate',
      isCompleted: false,
      createdAt: now + 2,
      order: now + 2,
    },
    {
      id: 'sample-4',
      content: '긴급하지도 중요하지도 않음 - SNS 확인',
      quadrant: 'dont_do',
      isCompleted: false,
      createdAt: now + 3,
      order: now + 3,
    },
  ];
};
