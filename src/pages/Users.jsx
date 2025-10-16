import {UseState,UseEffect} from "react";
import api from "../axios";

export default function  UserList(){
 const [ user, setUser] = UseState([]);
 const [ isLoading, setIsLoding ] = UseState ([]);
 const [ error, setError] = UseState ([]);
 return (
    <div className ="max-w-xl3 mx-auto mt-6">
        <h3 className></h3>
    
    </div>
 );
}