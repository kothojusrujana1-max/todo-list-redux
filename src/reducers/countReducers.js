   const initialValue= {
        arr: [

            "I want to eat",
            "i want to sing",
            "i want to swim"
        ]
    }
    function reducer(state=initialValue,action){
switch(action.type){
    case "ADD":
        return{
arr:[
       ...state.arr,
       action.payload
      ]
        };
        case "DELETE":
            return{
                arr:state.arr.filter((item,index)=>index !==action.payload)
            };
            case "UPDATE":
  return {
    arr: state.arr.map((item, index) =>
      index === action.payload.index
        ? action.payload.value
        : item
    )
  };

        default:
            return state;
}
}
export default reducer