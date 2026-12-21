import { useCallback } from "react"
import { PlusOutlined } from "@ant-design/icons"

import styles from "./style.css"

export default ({ onFiles }) => {
    const onNewFiles = useCallback(async e => {
        await onFiles(Array.from(e.target.files))
        e.target.value = null
    }, [ onFiles ])

    return (
       <>
        <input id="import-field" type="file" style={{ display: "none" }} onChange={onNewFiles} accept="image/*" multiple></input>
        <label htmlFor="import-field">
            <div className={styles.importBtn}>
                <PlusOutlined/>
            </div>
        </label>
       </>
    )
}