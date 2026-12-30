// MathJax 3 SVG pre-renderer for homotopy.dev (TYPES 2027 Metatheory Presentation)

const path = require('path');
let mjBase;
try {
    mjBase = path.dirname(require.resolve('mathjax-full/js/mathjax.js'));
} catch (_) {
    mjBase = path.resolve(__dirname, '../anders/node_modules/mathjax-full/js');
}
const {mathjax} = require(path.join(mjBase, 'mathjax.js'));
const {TeX} = require(path.join(mjBase, 'input/tex.js'));
const {SVG} = require(path.join(mjBase, 'output/svg.js'));
const {liteAdaptor} = require(path.join(mjBase, 'adaptors/liteAdaptor.js'));
const {RegisterHTMLHandler} = require(path.join(mjBase, 'handlers/html.js'));
const {AllPackages} = require(path.join(mjBase, 'input/tex/AllPackages.js'));

const adaptor = liteAdaptor();
RegisterHTMLHandler(adaptor);

const tex = new TeX({
    packages: ['base', 'autoload', 'require', 'ams', 'amscd', 'newcommand', 'configmacros'],
    inlineMath: [ ['$', '$'] ],
    displayMath: [ ['$$', '$$'] ],
    macros: {
        DM:        '\\mathrm{DM}',
        DLat:      '\\mathbf{DLat}_{0,1}',
        Weil:      '\\mathbf{Weil}',
        cSet:      '\\mathbf{cSet}',
        sSet:      '\\mathbf{sSet}',
        E:         '\\mathcal{E}',
        Einf:      '\\mathcal{E}_{\\infty}',
        Eweil:     '\\mathcal{E}_{\\mathrm{inf}}',
        Xinf:      '\\mathcal{X}_{\\Delta}',
        Xweil:     '\\mathcal{X}_{\\mathrm{inf}}',
        Spc:       '\\mathcal{S}',
        F:         '\\mathcal{F}',
        C:         '\\mathcal{C}',
        W:         '\\mathcal{W}',
        I:         '\\mathbb{I}',
        D:         '\\mathbb{D}',
        FF:        '\\mathbb{F}',
        ph:        '\\varphi',
        op:        '\\mathrm{op}',
        flatm:     '\\flat',
        sharpm:    '\\sharp',
        Imo:       '\\mathfrak{I}',
        Red:       '\\mathfrak{R}',
        llb:       ['[\\![{#1}]\\!]', 1],
        coloneqq:  '\\mathrel{:=}',
        st:        '\\mathrm{T}',
        scns:      '\\mathrm{C}',
        spr:       '\\mathrm{P}',
        cof:       '\\operatorname{cof}',
        Path:      '\\operatorname{Path}',
        PathP:     '\\operatorname{PathP}',
        Equiv:     '\\operatorname{Equiv}',
        Glue:      '\\operatorname{Glue}',
        DGlue:     '\\operatorname{DGlue}',
        Coeq:      '\\operatorname{Coeq}',
        Disc:      '\\operatorname{Disc}',
        Ext:       '\\operatorname{Ext}',
        Seg:       '\\operatorname{isSegal}',
        Rezk:      '\\operatorname{isRezk}',
        Kan:       '\\operatorname{Kan}',
        Pre:       '\\operatorname{Pre}',
        id:        '\\operatorname{id}',
        Hom:       '\\operatorname{Hom}',
        Cat:       '\\mathbf{Cat}',
        CovFib:    '\\operatorname{CovFib}',
        CocartFib: '\\operatorname{CocartFib}',
        PSh:       '\\operatorname{PSh}',
        Ty:        '\\operatorname{Ty}',
        Tm:        '\\operatorname{Tm}',
        lock:      '\\operatorname{lock}',
        Ne:        '\\operatorname{Ne}',
        Nf:        '\\operatorname{Nf}',
        nbe:       '\\operatorname{nbe}',
        transp:    '\\operatorname{transp}',
        hcomp:     '\\operatorname{hcomp}',
        Set:       '\\mathbf{Set}',
        PrL:       '\\mathbf{Pr}^{L}',
        Fun:       '\\mathrm{Fun}',
    }
});

let texErrors = 0;
tex.postFilters.add(({math, data}) => {
    if (!data.error) return;
    data.root.walkTree((node) => {
        if (node.isKind('merror')) {
            texErrors++;
            console.error('TeX error [' + texErrors + ']: ' + node.attributes.get('data-mjx-error') + ' in: ' + math.math);
        }
    });
});

const svg = new SVG({fontCache: 'local'});

function renderPug(block) {
    var recv;
    with ({pug_html: ''}) {
        eval(`(${block})();`);
        recv = pug_html;
    }
    return recv;
}

function renderTeX(formulae) {
    return adaptor.innerHTML(mathjax.document(formulae, {
        InputJax: tex,
        OutputJax: svg
    }).render().document.body);
}

exports.tex = function (block) {
    return renderTeX(renderPug(block));
};
