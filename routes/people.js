const express = require('express')
const router = express.Router()

const {
    getPerson,
    postPerson,
    updatePerson,
    deletePerson
} = require('../controllers/people')

// first way
// router.get('/', getPerson)
// router.post('/', postPerson)
// router.put('/:id', updatePerson)
// router.delete('/:id', deletePerson)

// chained way
router.route('/').get(getPerson).post(postPerson).
router.route('/:id').put(updatePerson).delete(deletePerson)

module.exports = router