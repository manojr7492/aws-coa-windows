# GetOntologyVersionResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**version** | [**OntologyVersionSummary**](OntologyVersionSummary.md) |  | 
**manifest** | **object** | Snapshot manifest (format version, per-file SHA-256, source proposals). Empty unless the version is PUBLISHED. | 
**diff** | **object** | Added, removed and changed IRIs per kind against the parent version. Empty unless the version is PUBLISHED. | 
**download_urls** | **Dict[str, str]** | Presigned GET URLs keyed by snapshot file name. | 
**breaking_metrics** | [**List[BreakingMetric]**](BreakingMetric.md) | Empty for a caller whose grant declares &#x60;allowedMetrics&#x60;; see &#x60;breakingMetricsHidden&#x60;. | 
**breaking_metrics_hidden** | **bool** | True when a deploy would break governed metrics that the caller&#39;s grant does not show (it declares &#x60;allowedMetrics&#x60;); they are not in &#x60;breakingMetrics&#x60;, and no count is given. Absent otherwise. | [optional] 
**catalog_gaps** | [**CatalogGaps**](CatalogGaps.md) |  | [optional] 

## Example

```python
from coa_control_plane_server.models.get_ontology_version_response_content import GetOntologyVersionResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of GetOntologyVersionResponseContent from a JSON string
get_ontology_version_response_content_instance = GetOntologyVersionResponseContent.from_json(json)
# print the JSON string representation of the object
print(GetOntologyVersionResponseContent.to_json())

# convert the object into a dict
get_ontology_version_response_content_dict = get_ontology_version_response_content_instance.to_dict()
# create an instance of GetOntologyVersionResponseContent from a dict
get_ontology_version_response_content_from_dict = GetOntologyVersionResponseContent.from_dict(get_ontology_version_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


