import "./css/Notebook.css";
import {handleTyping} from "./services/notebook";
("./services/notebook.ts");

function Notebook() {
    return (
        <>
            <section id="notebookContainer">
                <textarea
                    placeholder="Title"
                    onKeyUpCapture={handleTyping}
                />
            </section>
        </>
    );
}

export default Notebook;
