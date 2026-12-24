import CodeMirror from '@uiw/react-codemirror';
import {json} from '@codemirror/lang-json';
import {javascript} from '@codemirror/lang-javascript';
export default function CodeEditor({value,onChange,language,theme,readOnly=false}:{value:string;onChange:(v:string)=>void;language:'json'|'tsx';theme:'light'|'dark';readOnly?:boolean}){
 return <div className="ga-code"><CodeMirror value={value} onChange={onChange} extensions={[language==='json'?json():javascript({jsx:true,typescript:true})]} theme={theme} readOnly={readOnly} height="390px" basicSetup={{lineNumbers:true,foldGutter:true,highlightActiveLine:true}} aria-label={language==='json'?'JSON code editor':'React TSX editor'}/></div>;
}
