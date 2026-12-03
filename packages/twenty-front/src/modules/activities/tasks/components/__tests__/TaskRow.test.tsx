import { render, screen } from '@testing-library/react';

import { TaskRow } from '@/activities/tasks/components/TaskRow';
import { type Task } from '@/activities/types/Task';
import { beautifyExactDate } from '~/utils/date-utils';

jest.mock('@linaria/react', () => {
  const { createElement } = jest.requireActual('react');

  const CUSTOM_PROP_NAMES = ['isPast', 'completed', 'divider'];

  const createStyledComponent = (target: unknown) => () => {
    const StyledComponent = ({ isPast, ...props }: Record<string, unknown>) => {
      const forwardedProps =
        typeof target === 'string'
          ? Object.fromEntries(
              Object.entries(props).filter(
                ([propName]) => !CUSTOM_PROP_NAMES.includes(propName),
              ),
            )
          : props;

      return createElement(target, {
        ...forwardedProps,
        ...(isPast === undefined ? {} : { 'data-is-past': String(isPast) }),
      });
    };

    return StyledComponent;
  };

  const styled = new Proxy(
    (target: unknown) => createStyledComponent(target),
    {
      get: (_target, tagName: string) => createStyledComponent(tagName),
    },
  );

  return { styled };
});

jest.mock('@/activities/tasks/hooks/useCompleteTask', () => ({
  useCompleteTask: () => ({ completeTask: jest.fn() }),
}));

jest.mock('@/side-panel/hooks/useOpenRecordInSidePanel', () => ({
  useOpenRecordInSidePanel: () => ({ openRecordInSidePanel: jest.fn() }),
}));

jest.mock(
  '@/object-record/record-field/ui/hooks/useObjectMorphJunctionConfigOrThrow',
  () => ({
    useObjectMorphJunctionConfigOrThrow: () => ({
      junctionField: { name: 'taskTargets' },
    }),
  }),
);

jest.mock('@/activities/hooks/useActivityFieldComponentInstanceId', () => ({
  useActivityFieldComponentInstanceId: () => 'task-row-targets-test',
}));

jest.mock(
  '@/object-record/record-field/ui/components/FieldContextProvider',
  () => ({
    FieldContextProvider: () => null,
  }),
);

const ONE_DAY_IN_MILLISECONDS = 24 * 60 * 60 * 1000;

const buildTask = (
  status: Task['status'],
  dueAtOffsetInDays: number,
): Task =>
  ({
    __typename: 'Task',
    id: 'task-id',
    title: 'Send the contract',
    bodyV2: null,
    status,
    dueAt: new Date(
      Date.now() + dueAtOffsetInDays * ONE_DAY_IN_MILLISECONDS,
    ).toISOString(),
    assignee: null,
    assigneeId: null,
  }) as unknown as Task;

const renderDueDate = (task: Task) => {
  render(<TaskRow task={task} />);

  return screen.getByText(beautifyExactDate(task.dueAt as string));
};

describe('TaskRow due date color', () => {
  it('shows the overdue color for an In progress task due yesterday', () => {
    const dueDate = renderDueDate(buildTask('IN_PROGRESS', -1));

    expect(dueDate).toHaveAttribute('data-is-past', 'true');
  });

  it('shows the overdue color for a To do task due yesterday', () => {
    const dueDate = renderDueDate(buildTask('TODO', -1));

    expect(dueDate).toHaveAttribute('data-is-past', 'true');
  });

  it('shows the normal color for a Done task due yesterday', () => {
    const dueDate = renderDueDate(buildTask('DONE', -1));

    expect(dueDate).toHaveAttribute('data-is-past', 'false');
  });

  it('shows the normal color for an In progress task due tomorrow', () => {
    const dueDate = renderDueDate(buildTask('IN_PROGRESS', 1));

    expect(dueDate).toHaveAttribute('data-is-past', 'false');
  });
});
