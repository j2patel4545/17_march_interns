import Todo from '../models/TodoModel.js'

export  const TodoCreate =async(req,res)=>{
        const {Title,Description}  =req.body;
        try {
            
               const newTodo =new Todo({
                    Title,Description
                })
                await newTodo.save();
res.send("Todo Created Succesfully..!");
        } catch (error) {
            res.send(error);
        }
}

export const UpdateTodo = async(req,res)=>{
        const {Title,Description}  =req.body;
        const {id} = req.params;
        try {
           await Todo.findByIdAndUpdate(id,{Title,Description});
                    res.send("updated Succesfully");
        } catch (error) {
            res.send("Server Error");
        }
    
}
export const TodoDelet =async (req,res)=>{
            const {id} = req.params;
try {
    await Todo.findByIdAndDelete(id)
    res.send("Deleted Sucesfully..!")
} catch (error) {
        res.send("Deleted Failed..!")

}
}
