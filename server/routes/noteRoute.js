const express = require('express');
const { note, getNotes, updateNotes, deleteNote } = require('../controller/noteController');
const { middleware } = require('../middleware/middleware');

const router = express.Router();

router.post('/create', middleware, note);
router.get('/', middleware, getNotes);
router.put('/:id',middleware, updateNotes);
router.delete('/delete/:id',middleware, deleteNote);

module.exports = router