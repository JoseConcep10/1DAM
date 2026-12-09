// Aplica una hoja XSLT a un XML con el procesador de Java y escribe el resultado: java Transformar.java datos.xml hoja.xsl
import javax.xml.transform.*;
import javax.xml.transform.stream.*;
import java.io.*;

public class Transformar {
    public static void main(String[] args) throws Exception {
        Transformer t = TransformerFactory.newInstance().newTransformer(new StreamSource(new File(args[1])));
        StringWriter w = new StringWriter();
        t.transform(new StreamSource(new File(args[0])), new StreamResult(w));
        PrintStream out = new PrintStream(new FileOutputStream(FileDescriptor.out), true, "UTF-8");
        out.print(w);
    }
}
