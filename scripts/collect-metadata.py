"""Tải riêng dữ kiện thư mục công khai, không tải tác phẩm hay hình ảnh."""
import csv
import io
import json
import pathlib
import re
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[1]
OUT = ROOT / "content" / "facts"
OUT.mkdir(parents=True, exist_ok=True)
def stream(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent":"OlympiaStudyHub/1.0 educational metadata"}), timeout=180)
def save(name, obj):
    (OUT / (name + ".json")).write_text(json.dumps(obj, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    print(name, len(obj), flush=True)

with stream("https://raw.githubusercontent.com/mledoze/countries/master/countries.json") as f:
    countries=json.load(f)
save("countries", [{k:c.get(k) for k in ("cca2","cca3","name","capital","continents","currencies","languages","borders")} for c in countries if c.get("unMember")])

authors = """Austen, Jane|Dickens, Charles|Shakespeare, William|Twain, Mark|Doyle, Arthur Conan|Wells, H. G.|Verne, Jules|Hugo, Victor|Dumas, Alexandre|Dickinson, Emily|Woolf, Virginia|Bronte, Charlotte|Brontë, Charlotte|Brontë, Emily|Brontë, Anne|Eliot, George|Hardy, Thomas|Tolstoy, Leo|Dostoyevsky, Fyodor|Dostoevsky, Fyodor|Chekhov, Anton|Gogol, Nikolai|Pushkin, Aleksandr Sergeyevich|Kafka, Franz|Goethe, Johann Wolfgang von|Dante Alighieri|Cervantes, Miguel de|Boccaccio, Giovanni|Homer|Virgil|Ovid|Plato|Aristotle|Sophocles|Euripides|Aeschylus|Herodotus|Thucydides|Marcus Aurelius|Montesquieu|Voltaire|Rousseau, Jean-Jacques|Balzac, Honoré de|Flaubert, Gustave|Stendhal|Maupassant, Guy de|Zola, Émile|Proust, Marcel|Camus, Albert|Ibsen, Henrik|Strindberg, August|Andersen, H. C.|Grimm, Jacob|Carroll, Lewis|Stevenson, Robert Louis|Kipling, Rudyard|London, Jack|Poe, Edgar Allan|Whitman, Walt|Hawthorne, Nathaniel|Melville, Herman|Alcott, Louisa May|Emerson, Ralph Waldo|Thoreau, Henry David|Dickens, Mary|Browning, Robert|Browning, Elizabeth Barrett|Keats, John|Shelley, Percy Bysshe|Shelley, Mary|Byron, George Gordon|Wordsworth, William|Coleridge, Samuel Taylor|Blake, William|Milton, John|Chaucer, Geoffrey|Swift, Jonathan|Defoe, Daniel|Fielding, Henry|Goldsmith, Oliver|Burns, Robert|Tennyson, Alfred|Borges, Jorge Luis|Tagore, Rabindranath|Gandhi, Mahatma|Bashō, Matsuo|Wilde, Oscar|Conrad, Joseph|Joyce, James|Chekhov, Anton Pavlovich|Gorky, Maksim|Homer, The|Molière|Racine, Jean|Corneille, Pierre|La Fontaine, Jean de|Rabelais, François|Sappho|Homer|Hesse, Hermann|Rilke, Rainer Maria|Mann, Thomas""".split("|")
names={a.casefold():a for a in authors}
books=[]
with stream("https://www.gutenberg.org/cache/epub/feeds/pg_catalog.csv") as f:
    for r in csv.DictReader(io.TextIOWrapper(f,encoding="utf-8-sig",newline="")):
        author=re.sub(r",\s*\d{3,4}(?:-\d{0,4})?\.?$","",r["Authors"]).strip()
        title=r["Title"].strip()
        if r["Type"]!="Text" or r["Language"] not in ("en","fr","de","es","it") or author.casefold() not in names: continue
        if len(title)>90 or len(title)<5 or re.search(r"\b(volume|vol\.|edition|selected|complete|works|translation|illustrated|collection|letters|poems|anthology)\b",title,re.I): continue
        if not any(s in r["Subjects"] for s in ("Fiction","Drama","Poetry","Literature","Literary","Tales")): continue
        books.append({"id":r["Text#"],"title":title,"author":names[author.casefold()]})
save("books",books)

artists="""Leonardo da Vinci|Michelangelo|Raphael|Sandro Botticelli|Titian|Tintoretto|Giotto|Caravaggio|Rembrandt|Johannes Vermeer|Peter Paul Rubens|Anthony van Dyck|Albrecht Dürer|Lucas Cranach|Pieter Bruegel|Hieronymus Bosch|Claude Monet|Édouard Manet|Pierre-Auguste Renoir|Edgar Degas|Paul Cézanne|Vincent van Gogh|Paul Gauguin|Henri Matisse|Pablo Picasso|Gustav Klimt|Edvard Munch|Eugène Delacroix|Jean-Auguste-Dominique Ingres|Jacques-Louis David|Jean-Baptiste-Camille Corot|Gustave Courbet|Camille Pissarro|Alfred Sisley|Berthe Morisot|Mary Cassatt|Élisabeth Louise Vigée Le Brun|Francisco de Goya|Diego Velázquez|El Greco|J. M. W. Turner|John Constable|William Blake|Thomas Gainsborough|Joshua Reynolds|James McNeill Whistler|John Singer Sargent|Winslow Homer|Edward Hopper|Georgia O'Keeffe|Frida Kahlo|Diego Rivera|Hokusai|Hiroshige|Utagawa Kuniyoshi|Kitagawa Utamaro|Katsushika Hokusai|Kandinsky|Paul Klee|Egon Schiele|Amedeo Modigliani|Marc Chagall|Henri Rousseau|Georges Seurat|Henri de Toulouse-Lautrec|Gustave Moreau|William-Adolphe Bouguereau|John William Waterhouse|Dante Gabriel Rossetti|Edward Burne-Jones|Giovanni Bellini|Paolo Veronese|Andrea Mantegna|Masaccio|Fra Angelico|Piero della Francesca|Domenico Ghirlandaio|Filippo Lippi|Hans Holbein|Jan van Eyck|Rogier van der Weyden|Hans Memling|Jean-Antoine Watteau|Jean-Honoré Fragonard|Édouard Vuillard|Pierre Bonnard|Camille Claudel|Auguste Rodin|Constantin Brâncuși|Gian Lorenzo Bernini|Antonio Canova|Donatello|Auguste Renoir""".split("|")
art=[]
with stream("https://media.githubusercontent.com/media/metmuseum/openaccess/master/MetObjects.csv") as f:
    for r in csv.DictReader(io.TextIOWrapper(f,encoding="utf-8-sig",newline="")):
        if r.get("Is Public Domain","").lower()!="true": continue
        if r.get("Classification","") not in ("Paintings","Sculpture","Drawings","Prints"): continue
        artist=r.get("Artist Display Name","")
        if not artist or not any(a.casefold() in artist.casefold() for a in artists): continue
        title=r.get("Title","").strip()
        if not title or len(title)>85 or re.search(r"\b(after|attributed|school of|workshop|copy|circle of)\b",artist,re.I):continue
        art.append({"id":r["Object ID"],"title":title,"artist":artist,"classification":r["Classification"]})
save("art",art)


