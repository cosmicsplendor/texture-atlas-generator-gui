import { useContext, useMemo } from "react"

import AppContext from "../../../AppContext"
import ImportedItem from "./ImportedItem"
import styles from "../style.css"

export default () => {
    const { imports } = useContext(AppContext)
    
    return (
        <>
            { 
                imports.length ? 
                <div className={styles.importsContainer}> {imports.map(item => <ImportedItem key={item.id} {...item}/>)} </div> :
                <div className={styles.noImportsMsg}> Browse or Drag 'n Drop Images </div> 
            }
        </>
    )
}