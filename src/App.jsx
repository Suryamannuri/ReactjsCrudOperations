import { Route, Routes } from "react-router-dom";
import "./App.css";
import StudentTable from "./componets/StudentTable";
import CreateStudent from "./componets/CreateStudent";
import ViewDetails from "./componets/ViewDetails";
import EditDetails from "./componets/EditDetails";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<StudentTable />} />
        <Route path="/create" element={<CreateStudent />} />
        <Route path="/view/:studentid" element={<ViewDetails />} />
        <Route path="/edit/:studentid" element={<EditDetails />} />
      </Routes>
    </>
  );
}

export default App;
