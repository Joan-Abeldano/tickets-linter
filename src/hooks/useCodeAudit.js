import { useState } from 'react';

export const useCodeAudit = () => {
    const [codeToAudit, setCodeToAudit] = useState(
        '// Pega tu código aquí\nvar x = 10;\nfunction test(){\n  if(x == 10){\n    alert("Error");\n  }\n}'
    );
    const [auditResults, setAuditResults] = useState([]);
    
    const auditRules = [
        {
            check: (line) => line.includes('var '),
            msg: 'Uso de "var" detectado. Se recomienda usar "let" o "const" para evitar problemas de scope.',
            severity: 'Baja'
        },
        {
            check: (line) => line.includes('alert('),
            msg: 'Uso de "alert()" detectado. Bloquea el hilo principal; usa modales personalizados.',
            severity: 'Media'
        },
        {
            check: (line) => line.includes(' == ') && !line.includes(' === '),
            msg: 'Comparación débil (==). Usa comparación estricta (===) para evitar coerción de tipos.',
            severity: 'Media'
        },
        {
            check: (line) => line.match(/function.*\{\s*\}/),
            msg: 'Función vacía detectada. Elimina código muerto para mejorar la mantenibilidad.',
            severity: 'Baja'
        }
    ];
    
    const runAudit = () => {
        const findings = [];
        const lines = codeToAudit.split('\n');
        
        lines.forEach((line, index) => {
            auditRules.forEach(rule => {
                if (rule.check(line)) {
                    findings.push({
                        line: index + 1,
                        msg: rule.msg,
                        severity: rule.severity
                    });
                }
            });
        });
        
        setAuditResults(findings);
    };
    
    return {
        codeToAudit,
        setCodeToAudit,
        auditResults,
        runAudit
    };
};
