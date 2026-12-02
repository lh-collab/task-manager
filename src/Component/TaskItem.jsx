
// Composant TaskItem : affiche une tâche avec son état, un bouton pour la terminer et un bouton pour la supprimer

function TaskItem({ task, onComplete, onDelete }) {
    return (
        <div className="task">
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>État : {task.status}</p>
            {task.status === "En cours" && (
            <button onClick={() => onComplete(task.id)}>Marquer comme terminée</button>
        )}
            <button onClick={() => onDelete(task.id)}>Supprimer</button>
        </div>
    );
}
export default TaskItem;