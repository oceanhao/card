(function(){"use strict";const y="/shared/pyodide/0.27.7/";var u=`"""Browser interface for Policy.reset() and Policy.step()."""

from copy import deepcopy
import numpy as np


class Runner:
    def __init__(self, source):
        space = {"__name__": "policy"}
        exec(compile(source, "policy.py", "exec"), space)
        self.policy = space["Policy"]
        self.index = -1

    def plan(self, pixels, robot, instruction, index):
        # Interventions can replace a proposed action at the same physical step.
        if index == 0:
            self.current = self.policy()
            self.current.reset()
        elif index == self.index + 1:
            self.current = self.proposed
        elif index != self.index:
            raise ValueError("Please reset the scene")
        self.index = index
        image = np.frombuffer(pixels.to_py(), dtype=np.uint8).reshape(360, 720, 4)
        state = np.frombuffer(robot.to_py(), dtype=np.float32).copy()
        front, wrist = image[:, :360, :3].copy(), image[:, 360:, :3].copy()
        candidate = deepcopy(self.current)
        answer = candidate.step(front, wrist, state, instruction)
        result = np.asarray(answer, np.float32)
        if result.shape != (7,) or not np.all(np.isfinite(result)) or np.any(abs(result) > 1):
            raise ValueError("Expected seven finite action values in [-1, 1]")
        self.proposed = candidate
        return result.tolist()


Runner
`;const l=(n,e=[])=>self.postMessage(n,{transfer:e});let f,s;async function m(){const n=new URL(y,self.location.href).href;importScripts(n+"pyodide.js");const e=await loadPyodide({indexURL:n,fullStdLib:!1,stdout:()=>{}});await e.loadPackage(["numpy","scipy"],{messageCallback:()=>{}}),f=e.runPython(u)}function d(n,e,o,i,t){const c=performance.now(),a=n.plan(e,o,i,t);try{return{action:Float32Array.from(a.toJs()),infer:performance.now()-c}}finally{a.destroy()}}self.onmessage=async({data:n})=>{const{id:e,op:o,source:i,pixels:t,state:c,instruction:a,step:x}=n;try{if(o==="init")await m(),i!==void 0&&(s=f(i)),l({id:e,result:{}});else if(o==="plan"){if(!s)throw Error("Reload the policy");const r=d(s,t,c,a,x);l({id:e,result:{...r,pixels:t}},[t.buffer])}else if(o==="try"){const r=f(i);let p=!1;try{const h=d(r,t,c,a,0);n.apply&&(s?.destroy(),s=r,p=!0),l({id:e,result:h})}finally{p||r.destroy()}}else throw Error("Unknown request")}catch(r){const p=r instanceof Error?r.message:String(r);l({id:e,error:p.slice(-1400)||"Python error"})}}})();
