# GetGraphDatatypePropertyResponseContent

A node in the ontology graph — a class, property, or individual — with its IRI, kind, namespace, associated labels/comments, and outgoing edges.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**uri** | **str** | IRI of the vertex. | 
**kind** | **str** | Vertex kind (class, object-property, datatype-property, etc.). | 
**namespace** | **str** | Namespace the vertex belongs to. | 
**types** | **List[str]** | RDF types (rdf:type) declared on the vertex. | [optional] 
**labels** | **List[str]** | Human-readable labels (rdfs:label) of the vertex. | [optional] 
**comments** | **List[str]** | Descriptive comments (rdfs:comment) on the vertex. | [optional] 
**alt_labels** | **List[str]** | Alternative labels (skos:altLabel) — carries source synonyms curated during enrichment and emitted onto the induced class/property. | [optional] 
**graph_uris** | **List[str]** | IRIs of the named graphs the vertex appears in. | [optional] 
**is_mapped** | **bool** | Whether this vertex carries &#x60;&#x60;coa:isMapped true&#x60;&#x60;: it is backed by an R2RML mapping and therefore answerable by the structured Tier-2 (NL-to-SPARQL / NL-to-SQL) path. Structured / table-backed classes are true; unstructured-induced and foundational classes are false (the marker is absent). A property is never true: an attribute or relationship (&#x60;&#x60;owl:DatatypeProperty&#x60;&#x60; or &#x60;&#x60;owl:ObjectProperty&#x60;&#x60;) that no mapping maps although one of its domains (or, for a relationship, one of its ranges) is mapped carries &#x60;&#x60;coa:isMapped false&#x60;&#x60;, and structured queries leave it out. Derived from the top-level &#x60;&#x60;coa:isMapped&#x60;&#x60; triple and excluded from &#x60;&#x60;edges&#x60;&#x60;. | [optional] 
**superseded** | **Dict[str, List[str]]** | Retired annotation literals keyed by kind (&#x60;&#x60;comments&#x60;&#x60; / &#x60;&#x60;definitions&#x60;&#x60; / &#x60;&#x60;altLabels&#x60;&#x60; / &#x60;&#x60;glossaryTerms&#x60;&#x60; / &#x60;&#x60;tags&#x60;&#x60;). See &#x60;&#x60;GraphVertex.superseded&#x60;&#x60;. | [optional] 
**edges** | [**List[GraphEdge]**](GraphEdge.md) | Outgoing relationship edges from this vertex. A mapped class read from one table, and a mapped attribute read from one column, also carry a &#x60;&#x60;coa:physicalName&#x60;&#x60; literal edge: the table or column name, which deploy derives from the R2RML mapping like &#x60;&#x60;coa:isMapped&#x60;&#x60;. A mapped property whose domain (or range) is not the class its mapping reads it from (or joins it to) carries &#x60;&#x60;coa:mappedDomain&#x60;&#x60; (or &#x60;&#x60;coa:mappedRange&#x60;&#x60;) edges to those classes, derived the same way. | [optional] 

## Example

```python
from coa_control_plane_server.models.get_graph_datatype_property_response_content import GetGraphDatatypePropertyResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of GetGraphDatatypePropertyResponseContent from a JSON string
get_graph_datatype_property_response_content_instance = GetGraphDatatypePropertyResponseContent.from_json(json)
# print the JSON string representation of the object
print(GetGraphDatatypePropertyResponseContent.to_json())

# convert the object into a dict
get_graph_datatype_property_response_content_dict = get_graph_datatype_property_response_content_instance.to_dict()
# create an instance of GetGraphDatatypePropertyResponseContent from a dict
get_graph_datatype_property_response_content_from_dict = GetGraphDatatypePropertyResponseContent.from_dict(get_graph_datatype_property_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


