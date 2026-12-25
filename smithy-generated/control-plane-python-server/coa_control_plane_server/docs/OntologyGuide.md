# OntologyGuide

Optional ontology that guides unstructured (DOCUMENTS) extraction. When set, the kg-build task downloads the referenced Turtle and passes it to graphrag's ExtractionConfig(ontology=...), steering (align) or constraining (strict) the entity/relationship types emitted. Coexists with preferredEntityClassifications and inferEntityClassifications: an explicit preferred list still wins, and corpus inference (when enabled) runs in extend rather than replace mode so it does not discard the ontology's seeded classes — graphrag only rejects combining an ontology with replace-mode inference.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**ontology_s3_uri** | **str** | Key of the ontology Turtle (.ttl) the user supplied for this source, under this namespace&#39;s own upload prefix (what GetDocumentUploadUrls produces) — i.e. \&quot;{namespaceId}/raw/{uploadId}/{filename}\&quot;. Rejected with 400 if it names another namespace&#39;s prefix or a full s3:// URI; kg-build downloads it at ingest and hands it to graphrag. | 
**authority** | [**OntologyAuthority**](OntologyAuthority.md) |  | [optional] 

## Example

```python
from coa_control_plane_server.models.ontology_guide import OntologyGuide

# TODO update the JSON string below
json = "{}"
# create an instance of OntologyGuide from a JSON string
ontology_guide_instance = OntologyGuide.from_json(json)
# print the JSON string representation of the object
print(OntologyGuide.to_json())

# convert the object into a dict
ontology_guide_dict = ontology_guide_instance.to_dict()
# create an instance of OntologyGuide from a dict
ontology_guide_from_dict = OntologyGuide.from_dict(ontology_guide_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


