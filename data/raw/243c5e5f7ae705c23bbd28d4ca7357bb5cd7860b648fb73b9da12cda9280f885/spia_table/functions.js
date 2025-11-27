function custom_func_340dd0b242756c19b08ed020ba9e54e2(value, row) { try { 
  if (value && value.trim() !== "") {
      var geneValues = value.split(', ');
      var data = [];
      geneValues.forEach(function(geneValue) {
        var parts = geneValue.split(':');
        var gene = parts[0];
        var val = parseFloat(parts[1]);

        data.push({"gene": gene, "value": val});
    });
    return data;
  } else {
      return "";
  }
 } catch (e) { datavzrd.custom_error(e, 'study_items') }}
function custom_func_544c89a9686f2291bc96bbc92f965974(value, row) { try { 
  var parts = value.match(/\((\d+), (\d+)\)/);
  if (parts) {
    var x = parseInt(parts[1]);
    var y = parseInt(parts[2]);
    return [{"category": "DE_genes", "amount": x, "percentage": x/y}, {"category": "genes", "amount": y, "percentage": x/y}];
  } else {
    return "";
  }
 } catch (e) { datavzrd.custom_error(e, 'gene_ratio') }}
