export default function Message({type, children}){
    return(
        <div className={"message message-" + type}>
            {children}
        </div>
    )
}