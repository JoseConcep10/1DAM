// Analiza todos los .xml de una carpeta con el analizador de Java y dice de cada uno:
// MAL (mal formado), BIEN (bien formado, sin DOCTYPE), VALIDO o NOVALIDO (con DOCTYPE), y el primer error.
// Lo usa xml.js: java Validar.java <carpeta>
import javax.xml.parsers.*;
import org.xml.sax.*;
import java.io.*;
import java.nio.file.*;
import java.util.*;

public class Validar {
    public static void main(String[] args) throws Exception {
        File[] fs = new File(args[0]).listFiles((d, n) -> n.endsWith(".xml"));
        Arrays.sort(fs);
        for (File f : fs) {
            String txt = Files.readString(f.toPath());
            boolean dtd = txt.contains("<!DOCTYPE");
            DocumentBuilderFactory fac = DocumentBuilderFactory.newInstance();
            fac.setValidating(dtd);
            DocumentBuilder b = fac.newDocumentBuilder();
            List<String> errs = new ArrayList<>();
            b.setErrorHandler(new ErrorHandler() {
                public void warning(SAXParseException e) { }
                public void error(SAXParseException e) { errs.add(e.getMessage()); }
                public void fatalError(SAXParseException e) throws SAXException { throw e; }
            });
            String estado, msg = "";
            try {
                b.parse(f);
                if (!dtd) estado = "BIEN";
                else if (errs.isEmpty()) estado = "VALIDO";
                else { estado = "NOVALIDO"; msg = errs.get(0); }
            } catch (SAXParseException e) {
                estado = "MAL";
                msg = e.getMessage();
            }
            System.out.println(f.getName() + "\t" + estado + "\t" + msg.replace('\n', ' '));
        }
    }
}
