function fruits():string{
    return "Apple"
}

function complex():number | string | boolean {
    let data = 10;
    let name = "hello"
    let type = "age";

    if(type === "age"){
        return data;
    }else {
        return name ;
    }
}

// I have no Idea which type will be 
function anything():any{
    return
}