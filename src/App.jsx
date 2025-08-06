import { useState } from 'react'
import useDrivePicker from 'react-google-drive-picker'

function App() {
  const [openPicker, setOpenPicker] = useDrivePicker()

  const [selectedFiles, setSelectedFiles] = useState([])

  const handleOpenPicker = () => {
    openPicker({
      clientId: "123462823666-18a79n4641p9lkvet8e8lp0ht4mr6vpe.apps.googleusercontent.com",
      developerKey: "AIzaSyBr7xmKLzVLEaQW5VNZyyzRzy2du9K-hn4",
      viewId: "DOCS",
      showUploadFolders: true,
      supportDrives: true,
      multiselect: true,
      callbackFunction: (data) => {
        console.log(data);
      }
    })
  }

  return (
    <div className="">
      <button onClick={handleOpenPicker}>
        Open Picker
      </button>
    </div>
  )
}

export default App
