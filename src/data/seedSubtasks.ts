import type {Subtask} from "../domain/interfaces/subtask.interface"

export const subtasks: Subtask[] = [
    
    { id: 's1',  taskId: 't1', title: 'Create GitHub repo',        done: true },
    { id: 's2',  taskId: 't1', title: 'Add ESLint and Prettier',   done: true },
    { id: 's3',  taskId: 't1', title: 'Add README',                done: true },
    
    { id: 's4',  taskId: 't2', title: 'Wireframe',                 done: true },
    { id: 's5',  taskId: 't2', title: 'Build form component',      done: false },
    { id: 's6',  taskId: 't2', title: 'Add validation messages',   done: false },
    
    { id: 's7',  taskId: 't3', title: 'Login endpoint',            done: false },
    { id: 's8',  taskId: 't3', title: 'Token refresh',             done: false },
    
    { id: 's9',  taskId: 't4', title: 'Sidebar',                   done: true },
    { id: 's10', taskId: 't4', title: 'Header',                    done: true },
    { id: 's11', taskId: 't4', title: 'Responsive layout',         done: false },
    
    { id: 's12', taskId: 't5', title: 'Test user service',         done: false },
    { id: 's13', taskId: 't5', title: 'Test task service',         done: false },
    
    { id: 's14', taskId: 't7', title: 'Draw ER diagram',           done: true },
    { id: 's15', taskId: 't7', title: 'Write migrations',          done: true },
    
    { id: 's16', taskId: 't8', title: 'Lint job',                  done: true },
    { id: 's17', taskId: 't8', title: 'Test job',                  done: false },
    { id: 's18', taskId: 't8', title: 'Build job',                 done: false },
    
    { id: 's19', taskId: 't9', title: 'Email templates',           done: false },
    { id: 's20', taskId: 't9', title: 'In-app notification list',  done: false },
    
    { id: 's21', taskId: 't10', title: 'Audit dependencies',       done: true },
    { id: 's22', taskId: 't10', title: 'Review auth flow',         done: false },
]
