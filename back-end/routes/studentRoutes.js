const router = require('express').Router();
const {studentAdd, studentList, studentDelete} = require('../controllers/studentController')

router.post("/insert", studentAdd);
router.get("/display", studentList);
router.delete("/delete/:_id",studentDelete);
module.exports = router;