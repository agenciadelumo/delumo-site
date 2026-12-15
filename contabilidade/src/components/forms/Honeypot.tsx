// Campo oculto para filtrar envios automáticos (robôs costumam preenchê-lo).
const Honeypot = () => (
    <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}>
        <label>
            Não preencha este campo
            <input type="text" name="empresa_site" tabIndex={-1} autoComplete="off" />
        </label>
    </div>
);

export default Honeypot;
