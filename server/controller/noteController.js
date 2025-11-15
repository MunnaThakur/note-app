const express = require("express");
const Note = require("../models/Note");

exports.note = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!title || !description) {
      return res
        .status(400)
        .json({ message: "Title and description are required!" });
    }

    const newNote = new Note({
      title,
      description,
      userId: req.user.id,
    });
    await newNote.save();
    return res.status(201).json({
      success: true,
      message: "Note added successfully",
      Title: newNote.title,
    });
  } catch (error) {
    console.log("Error in note controller", error);
    res.status(500).json({ message: error.message });
  }
};
// End create notes

exports.getNotes = async (req, res) => {
  try {
    const notes = await Note.find({userId: req.user.id});
    return res.status(200).json({ success: true, notes: notes });
  } catch (error) {
    console.log("error", error.message);
    return res
      .status(500)
      .json({ success: false, message: "cant retrive notes" });
  }
};
// End Get notes

exports.updateNotes = async (req, res) => {
  try {
    const { title, description } = req.body;
    const note = await Note.findByIdAndUpdate(
      req.params.id,
      { title, description },
      { new: true }
    );
    return res.status(200).json({ success: true, note: note });
  } catch (error) {
    console.log("error", error.message);
    return res
      .status(500)
      .json({ success: false, message: "cant update notes" });
  }
};
// End update note

exports.deleteNote = async(req,res)=>{
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    return res.status(200).json({success: true, note: note.title, message:"Deleted successfully"})
  } catch (error) {
    console.log("error", error.message);
    return res.status(500).json({success: false, message: "Not deleted something went wrong!"})
  }
}
// End deleteNote
