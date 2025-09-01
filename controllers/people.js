let { people } = require('../data')

const getPerson = (req, res) => {
  res.status(200).json({ success: true, data: people })
}

const postPerson = (req, res) => {
  const { name } = req.body
  if (!name) {
    return res
      .status(400)
      .json({ success: false, msg: 'please provide name value' })
  }
  res.status(201).json({ success: true, person: name })
}


const updatePerson = (req, res) =>{
    const {id} = req.params 
    const {name} = req.body // can use this because we used express.json() middleware and urlencoded middleware

    const person = people.find(person => person.id === Number(id))

    if(!person){
        return res.status(404).json({success:false, msg:`no person with ${id}`})
    }
    

    const newPeople = people.find(person => {
        if(person.id === Number(id)){
            person.name = name // update the name
        }

        return person
    })

    res.status(200).json({ success: true, data: newPeople })    
}

const deletePerson = (req, res) => {
    const {id} = req.params
    const person = people.find(person => person.id === Number(id))

    if(!person){
        return res.status(404).json({success:false, msg:`no person with ${id}`})
    }

    // delete the person
    const newPeople = people.filter(person => person.id !== Number(id))

    res.status(200).json({success:true, data: newPeople})

}

module.exports = {
    getPerson,
    postPerson,
    updatePerson,
    deletePerson
}