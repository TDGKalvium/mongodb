const mongoose = require('mongoose')
const conectionString = 'mongodb://localhost:27017/kalviumDB'
mongoose.connect(conectionString,{
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(()=>{
    console.log("Mongodb is running")

})
.catch(err=>{
    console.log(err)
})