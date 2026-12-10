import { useId } from "react"

export default function FormField({name, label, type, value, onChange, error}){
    const id = useId();
    const checkError = () => {
        if(error?.length > 0){
            return <ul className="form-field-errors">
                {error.map((msg) => <li key={msg}>{msg}</li>)}
            </ul>
        }
    }

    return (
        <div className="form-field">
            <label htmlFor={id}>{label}</label>
            <input id={id} type={type} value={value} name={name} onChange={onChange}/>
            {checkError()}
        </div>
    )
}