import React, { useContext } from 'react'
import editIcon from '/public/images/edit.svg'
import delIcon from '/public/images/del.svg'
import TodoContext from "../context"
import { useTranslation } from "react-i18next"
import { useState } from "react"
import DeleteModal from "./DeleteModal"

const NotesItem = ({ note,  toggle }) => {

    const [isDeleteOpen, setIsDeleteOpen] = useState(false);
    const { deleteNoteHandler,  editNoteHandler } = useContext(TodoContext)
    const { t } = useTranslation()
    
  return (
    <>
        <div className="notes__item">
            <div className={`notes__item-info ${!toggle ? 'active' : ''}`}>
                <h2 className="notes__item-title">{note.title}</h2>
                <span className="notes__item-date">{note.date}</span>
            </div>
            <p className="notes__item-text">{note.text}</p>
            <div className="notes__item-buttons">
                <button className="notes__item-button color" onClick={() => editNoteHandler(note)}>
                    <img src={editIcon} alt="" />
                    <span>{t('edit')}</span>
                </button>
                <button className="notes__item-button color2" onClick={() => setIsDeleteOpen(true)}>
                    <img src={delIcon} alt="" />
                    <span>{t('delete')}</span>
                </button>
            </div>
        </div>
        <DeleteModal
            isOpen={isDeleteOpen}
            onClose={() => setIsDeleteOpen(false)}
            onConfirm={() => {
                deleteNoteHandler(note.id)
                setIsDeleteOpen(false);
            }}
        />
    </>
  )
}

export default NotesItem