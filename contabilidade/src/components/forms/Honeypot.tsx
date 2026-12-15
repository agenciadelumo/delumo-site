// Campo oculto para filtrar envios automáticos (robôs costumam preenchê-lo).
const Honeypot = () => (
    <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}>
        <label>
            Deixe em branco
            <input type="text" name="hp_zx91" tabIndex={-1} autoComplete="new-password" />
        </label>
    </div>
);

export default Honeypot;
