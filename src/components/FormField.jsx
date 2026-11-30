import { useId } from "react"

export default function FormField({name, label, type, value, onChange, error}){
    const id = useId();

    return (
        <div className="form-field">
            <label htmlFor={id}>{label}</label>
            <input id={id} type={type} value={value} name={name} onChange={onChange}/>
            {error && <p className="form-field-error">{error}</p>}
        </div>
    )
}