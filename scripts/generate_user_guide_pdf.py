#!/usr/bin/env python3
"""Generate a PDF user guide for Motiva Shift."""

from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import mm, cm
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle,
    PageBreak, HRFlowable, ListFlowable, ListItem,
)
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY

W, H = A4
PRIMARY = colors.HexColor("#4F46E5")
DARK = colors.HexColor("#172033")
SOFT = colors.HexColor("#5F6B80")
LIGHT_BG = colors.HexColor("#F5F7FB")
BORDER = colors.HexColor("#DFE4EE")
ACCENT_LIGHT = colors.HexColor("#EEF2FF")

styles = getSampleStyleSheet()

title_style = ParagraphStyle(
    "GuideTitle", parent=styles["Title"],
    fontSize=28, leading=34, textColor=PRIMARY,
    spaceAfter=6, alignment=TA_CENTER,
)
subtitle_style = ParagraphStyle(
    "GuideSubtitle", parent=styles["Normal"],
    fontSize=14, leading=18, textColor=SOFT,
    spaceAfter=20, alignment=TA_CENTER,
)
h1_style = ParagraphStyle(
    "H1", parent=styles["Heading1"],
    fontSize=18, leading=22, textColor=DARK,
    spaceBefore=18, spaceAfter=8,
    borderPadding=(0, 0, 4, 0),
)
h2_style = ParagraphStyle(
    "H2", parent=styles["Heading2"],
    fontSize=13, leading=17, textColor=PRIMARY,
    spaceBefore=12, spaceAfter=6,
)
body_style = ParagraphStyle(
    "Body", parent=styles["BodyText"],
    fontSize=10, leading=14, textColor=DARK,
    spaceAfter=6, alignment=TA_JUSTIFY,
)
bullet_style = ParagraphStyle(
    "Bullet", parent=body_style,
    leftIndent=16, bulletIndent=6,
    spaceBefore=2, spaceAfter=2,
)
small_style = ParagraphStyle(
    "Small", parent=body_style,
    fontSize=9, leading=12, textColor=SOFT,
)
table_header_style = ParagraphStyle(
    "TableHeader", parent=body_style,
    fontSize=10, leading=13, textColor=colors.white,
    fontName="Helvetica-Bold",
)
table_cell_style = ParagraphStyle(
    "TableCell", parent=body_style,
    fontSize=10, leading=13,
)


def chrome(canv, doc):
    canv.saveState()
    canv.setFont("Helvetica", 8)
    canv.setFillColor(SOFT)
    canv.drawString(20 * mm, 12 * mm, "Motiva Shift — Guia de uso v0.2.0")
    canv.drawRightString(W - 20 * mm, 12 * mm, f"Pagina {doc.page}")
    canv.restoreState()


def hr():
    return HRFlowable(width="100%", thickness=0.5, color=BORDER, spaceAfter=8, spaceBefore=8)


def bullet(text):
    return Paragraph(f"\u2022  {text}", bullet_style)


def build():
    doc = SimpleDocTemplate(
        "/home/fran/Escritorio/motiva-shift/docs/Motiva_Shift_Guia_de_Uso.pdf",
        pagesize=A4,
        leftMargin=20 * mm, rightMargin=20 * mm,
        topMargin=25 * mm, bottomMargin=20 * mm,
        title="Motiva Shift — Guia de uso",
        author="Motiva Shift",
    )

    story = []

    # ── Cover ──
    story.append(Spacer(1, 40 * mm))
    story.append(Paragraph("Motiva Shift", title_style))
    story.append(Paragraph("Guia de uso v0.2.0", subtitle_style))
    story.append(Spacer(1, 10 * mm))
    story.append(Paragraph(
        "Calendario de turnos rotatorios para dispositivos moviles. "
        "Funciona sin conexion, sin cuentas y sin internet.",
        ParagraphStyle("CoverBody", parent=body_style, fontSize=12, leading=16, alignment=TA_CENTER, textColor=SOFT),
    ))
    story.append(Spacer(1, 30 * mm))
    story.append(hr())
    story.append(Paragraph(
        "Este documento describe todas las funciones de Motiva Shift para que "
        "cualquier persona pueda empezar a usarla sin necesidad de ayuda tecnica.",
        small_style,
    ))
    story.append(PageBreak())

    # ── 1. Que es ──
    story.append(Paragraph("1. Que es Motiva Shift", h1_style))
    story.append(Paragraph(
        "Motiva Shift es una aplicacion de calendario para personas con turnos "
        "rotatorios. Te dice que trabajas cada dia sin que tengas que calcular nada. "
        "Funciona completamente sin conexion, sin cuentas de usuario y sin enviar "
        "datos a ningun servidor.",
        body_style,
    ))
    story.append(Spacer(1, 4 * mm))

    # ── 2. Pantalla de Inicio ──
    story.append(Paragraph("2. Pantalla de Inicio", h1_style))
    story.append(Paragraph(
        "Al abrir la app ves de inmediato toda la informacion relevante del dia:",
        body_style,
    ))
    story.append(bullet("<b>Turno de hoy</b>: la letra (M, T, N o L), el nombre del turno y el horario."))
    story.append(bullet("<b>Proximo cambio</b>: cuando cambias de turno y a cual."))
    story.append(bullet("<b>Proximos dias</b>: los siguientes 7 dias con su letra de turno."))
    story.append(Spacer(1, 4 * mm))

    # ── 3. Calendario ──
    story.append(Paragraph("3. Calendario", h1_style))
    story.append(Paragraph(
        "Pulsa <b>Calendario</b> en la barra inferior para ver el mes completo.",
        body_style,
    ))
    story.append(bullet("Cada dia muestra el <b>numero</b> y la <b>letra del turno</b> (M, T, N o L)."))
    story.append(bullet("Si hay una <b>nota</b> en un dia, aparece una estrella (star)."))
    story.append(bullet("Los <b>festivos</b> se marcan con una franja diagonal ambar sobre toda la celda."))
    story.append(bullet("Los dias fuera del mes actual aparecen atenuados."))
    story.append(bullet("<b>Hoy</b> tiene un borde azul y el numero en fondo azul."))
    story.append(bullet("Pulsa cualquier dia para ver detalles o editarlo."))
    story.append(Spacer(1, 3 * mm))

    story.append(Paragraph("Navegacion del calendario", h2_style))
    story.append(bullet("Flechas &lt; y &gt; para cambiar de mes."))
    story.append(bullet("Boton <b>Hoy</b> para volver al mes actual."))
    story.append(Spacer(1, 4 * mm))

    # ── 4. Editor de dia ──
    story.append(Paragraph("4. Editor de dia", h1_style))
    story.append(Paragraph(
        "Al pulsar un dia se abre un panel desde abajo con:",
        body_style,
    ))
    story.append(bullet("El <b>turno calculado</b> por el ciclo."))
    story.append(bullet("Opcion de <b>sustituir</b> ese dia por otro turno."))
    story.append(bullet("Opcion de marcar como <b>festivo</b>."))
    story.append(bullet("Campo de <b>nota</b> libre (servicio extraordinario, formacion, cambio...)."))
    story.append(bullet("Boton <b>Guardar</b> o <b>Restaurar</b> (vuelve al turno calculado)."))
    story.append(Spacer(1, 4 * mm))

    # ── 5. Configuracion ──
    story.append(Paragraph("5. Configuracion", h1_style))
    story.append(Paragraph(
        "Pulsa <b>Configurar</b> para personalizar todo. La configuracion esta "
        "dividida en secciones:",
        body_style,
    ))

    story.append(Paragraph("5.1 Mis calendarios", h2_style))
    story.append(bullet("Seleccionar entre varios calendarios guardados."))
    story.append(bullet("Crear uno nuevo o duplicar el actual."))
    story.append(bullet("Eliminar un calendario (siempre debe quedar al menos uno)."))

    story.append(Paragraph("5.2 Identidad", h2_style))
    story.append(bullet("<b>Titulo</b>: nombre del calendario (ej: \"Turno Policia Local\")."))
    story.append(bullet("<b>Empresa</b>: organizacion o unidad."))
    story.append(bullet("<b>Fecha del dia 1</b>: la fecha de referencia para el calculo del ciclo."))
    story.append(bullet("<b>Color principal</b>: color accent de la app."))

    story.append(Paragraph("5.3 Tipos de turno", h2_style))
    story.append(Paragraph(
        "Cada tipo de turno tiene abreviatura en espanol e ingles, horario "
        "(hora de inicio y fin), color y si es descanso o no. "
        "Para editar un turno, pulsa sobre el para expandirlo.",
        body_style,
    ))

    story.append(Paragraph("5.4 Cadencia", h2_style))
    story.append(bullet("Cada fila es un dia del ciclo que se repite indefinidamente."))
    story.append(bullet("Cambia el turno de cualquier dia con el desplegable."))
    story.append(bullet("<b>Subir/Bajar</b> para reordenar."))
    story.append(bullet("<b>Quitar</b> para eliminar un dia."))
    story.append(bullet("<b>Anadir dia</b> al final."))
    story.append(bullet("<b>Vista previa</b> scrollable de como se ve el ciclo."))
    story.append(Paragraph(
        "Puedes aplicar el patron americano de demostracion (2-2-2-6) con un boton.",
        small_style,
    ))

    story.append(Paragraph("5.5 Apariencia", h2_style))
    story.append(bullet("<b>Idioma</b>: Espanol o English."))
    story.append(bullet("<b>Tema</b>: Claro, Oscuro o Segun el dispositivo."))
    story.append(bullet("<b>Primer dia de la semana</b>: Lunes o Domingo."))
    story.append(bullet("<b>Densidad</b>: Comoda o Compacta."))
    story.append(bullet("<b>Mostrar horarios</b>: activar/desactivar horas en el calendario."))
    story.append(bullet(
        "<b>Colores individuales</b>: cuando esta desactivado, todos los turnos "
        "de trabajo comparten el mismo color y todos los descansos comparten "
        "un color neutro. Activalo si quieres un color diferente para manana, "
        "tarde y noche.",
    ))

    story.append(Paragraph("5.6 Datos", h2_style))
    story.append(bullet("<b>Exportar</b>: descarga una copia de seguridad en JSON."))
    story.append(bullet("<b>Importar</b>: carga una copia desde otro dispositivo."))
    story.append(bullet("<b>Restablecer</b>: vuelve a los datos de demostracion."))
    story.append(Spacer(1, 4 * mm))

    # ── 6. Letras de turno ──
    story.append(Paragraph("6. Letras de turno", h1_style))
    story.append(Paragraph(
        "Estas son las letras que ves en el calendario y en la pantalla de inicio:",
        body_style,
    ))

    shift_data = [
        [Paragraph("Letra", table_header_style), Paragraph("Significado", table_header_style)],
        [Paragraph("M", table_cell_style), Paragraph("Manana", table_cell_style)],
        [Paragraph("T", table_cell_style), Paragraph("Tarde", table_cell_style)],
        [Paragraph("N", table_cell_style), Paragraph("Noche", table_cell_style)],
        [Paragraph("L", table_cell_style), Paragraph("Libre / Descanso", table_cell_style)],
    ]
    shift_table = Table(shift_data, colWidths=[60, 200], hAlign="LEFT")
    shift_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), PRIMARY),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, LIGHT_BG]),
        ("GRID", (0, 0), (-1, -1), 0.5, BORDER),
        ("TOPPADDING", (0, 0), (-1, -1), 6),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
        ("LEFTPADDING", (0, 0), (-1, -1), 8),
    ]))
    story.append(shift_table)
    story.append(Spacer(1, 4 * mm))

    # ── 7. Datos y privacidad ──
    story.append(Paragraph("7. Datos y privacidad", h1_style))
    story.append(bullet("Todo se guarda <b>en tu dispositivo</b> (IndexedDB)."))
    story.append(bullet("<b>No hay cuenta</b>, no hay servidor, no hay internet necesario."))
    story.append(bullet("Puedes <b>exportar</b> una copia JSON e <b>importarla</b> en otro dispositivo."))
    story.append(bullet("No se envia ningun dato a terceros."))
    story.append(Spacer(1, 4 * mm))

    # ── 8. Consejos ──
    story.append(Paragraph("8. Consejos", h1_style))
    story.append(bullet(
        "<b>Elige bien tu fecha de referencia</b>: debe ser un dia del que sepas "
        "con certeza que turno te toco.",
    ))
    story.append(bullet(
        "<b>Usa festivos</b> para dias senalados: no cambian el turno calculado.",
    ))
    story.append(bullet(
        "<b>Las notas</b> sirven para anotar cambios puntuales, servicios "
        "extraordinarios, etc.",
    ))
    story.append(bullet(
        "<b>Exporta regularmente</b>: si cambias de telefono, la copia JSON te "
        "permite recuperar todo.",
    ))
    story.append(bullet(
        "<b>Colores individuales</b>: activalo si necesitas distinguir visualmente "
        "entre manana, tarde y noche.",
    ))

    doc.build(story, onFirstPage=chrome, onLaterPages=chrome)
    print("PDF generated: docs/Motiva_Shift_Guia_de_Uso.pdf")


if __name__ == "__main__":
    build()
