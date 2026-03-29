import React from "react";
import { useTranslation } from "react-i18next";

const DeleteModal = ({ isOpen, onClose, onConfirm }) => {
    const {t} = useTranslation()
    if (!isOpen) return null;

    return (
        <div className="delete-modal">
            <div className="delete-modal__box">
                <h3 className="delete-modal__box-title">
                    {t('aSure')}
                </h3>

                <div className="delete-modal__box-buttons">
                    <button
                        className="delete-modal__box-button cancel"
                        onClick={onClose}
                    >
                        {t('stop')}
                    </button>

                    <button
                        className="delete-modal__box-button delete"
                        onClick={onConfirm}
                    >
                        {t('delete')}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DeleteModal;