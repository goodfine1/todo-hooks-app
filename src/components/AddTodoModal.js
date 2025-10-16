import React, { useRef } from 'react';

const AddTodoModal = ({ onAdd, onClose }) => {
    const inputRef = useRef(null);

    const handleAdd = () => {
        const title = inputRef.current.value.trim();
        if (title) {
            onAdd({
                title,
                completed: false,
                id: Date.now()
            });
            inputRef.current.value = '';
            onClose();
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleAdd();
        }
    };

    return (
        <div className="modal">
            <div className="modal-content">
                <h3>Добавить задачу</h3>
                <input
                    ref={inputRef}
                    type="text"
                    placeholder="Название задачи"
                    onKeyPress={handleKeyPress}
                    autoFocus
                />
                <div className="modal-actions">
                    <button onClick={onClose}>Отмена</button>
                    <button onClick={handleAdd}>Добавить</button>
                </div>
            </div>
        </div>
    );
};

export default AddTodoModal;