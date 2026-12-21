import { useCallback, useContext, useState } from "react"
import { notification } from "antd"

import ImportedItems from "./ImportedItemsList"
import ImportBtn from "./ImportBtn"
import Panel from "../UIPrimitives/Panel"
import AppContext from "../../AppContext"
import styles from "./style.css"

const readFile = file => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => {
            const tempImg = new Image()
            const { result } = reader
            tempImg.onload = () => {
                resolve({
                    name: file.name.replace(/\..+/, "").trim(),
                    originalName: file.name,
                    src: result,
                    width: tempImg.width,
                    height: tempImg.height
                })
            }
            tempImg.onerror = () => reject(new Error(`Could not read image: ${file.name}`))
            tempImg.src = result
        }
        reader.onerror = reject
        reader.readAsDataURL(file)
    })
}

export default () => {
    const { importAxns, imports } = useContext(AppContext)
    const [ isDragActive, setIsDragActive ] = useState(false)

    const onFiles = useCallback(async files => {
        const newImports = []
        const names = new Set(imports.map(({ name }) => name))

        for (const file of files) {
            if (file.type && !file.type.startsWith("image/")) continue

            try {
                const newImport = await readFile(file)
                if (names.has(newImport.name)) {
                    notification.open({
                        message: "Duplicate Import",
                        description: `Attempting to import a duplicate image or an image with the filename that clashes with one of the already imported images: "${newImport.originalName}"`
                    })
                } else {
                    names.add(newImport.name)
                    newImports.push(newImport)
                }
            } catch (error) {
                notification.open({
                    message: "Could Not Import Image",
                    description: `Could not read "${file.name}" as an image`
                })
            }
        }

        if (newImports.length) importAxns.add(newImports)
    }, [ imports, importAxns ])

    const onDragEnter = useCallback(e => {
        if (Array.from(e.dataTransfer.types || []).includes("Files")) {
            e.preventDefault()
            setIsDragActive(true)
        }
    }, [])

    const onDragOver = useCallback(e => {
        if (Array.from(e.dataTransfer.types || []).includes("Files")) {
            e.preventDefault()
            e.dataTransfer.dropEffect = "copy"
        }
    }, [])

    const onDragLeave = useCallback(e => {
        if (!e.currentTarget.contains(e.relatedTarget)) setIsDragActive(false)
    }, [])

    const onDrop = useCallback(e => {
        e.preventDefault()
        setIsDragActive(false)
        onFiles(Array.from(e.dataTransfer.files))
    }, [ onFiles ])

    return (
        <Panel
            className={`${styles.importPanel} ${isDragActive ? styles.dragActive: ""}`}
            onDragEnter={onDragEnter}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            onDrop={onDrop}
        >
            <ImportBtn onFiles={onFiles} />
            <ImportedItems />
        </Panel>
    )
}