export default function Todo({todos}){
    
    const {title,id} =todos
    return (
        <div className="box">
            <p>Title: {title}</p>
            <h4>Id: {id}</h4>
        </div>
    )
}