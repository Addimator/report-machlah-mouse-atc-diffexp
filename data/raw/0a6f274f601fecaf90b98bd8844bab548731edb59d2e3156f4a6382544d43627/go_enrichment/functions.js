function custom_func_51591fbd0f467e46e1529491eeddae9c(value, row) { try { 
  var parts = value.match(/\((-?\d+\.\d+), (-?\d+\.\d+)\)/);
  if (parts) {
    var x = parseFloat(parts[1]);
    var y = parseFloat(parts[2]);
    return [{"category": "ratio_differential", "amount": x}, {"category": "ratio_size", "amount": y}];
  } else {
    return "";
  }
 } catch (e) { datavzrd.custom_error(e, 'enrichment') }}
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
