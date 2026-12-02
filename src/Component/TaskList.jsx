import TaskItem from "./TaskItem";

// Composant TaskList : reçoit la liste des tâches et affiche chaque tâche avec TaskItem

function TaskList({ tasks, onComplete, onDelete }) {
    return (
        <div>
            {tasks.map((task) => (
                <TaskItem
                    key={task.id}
                    task={task}
                    onComplete={onComplete}
                    onDelete={onDelete}
                />
        ))}
        </div>
    );
}
export default TaskList;