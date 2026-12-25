# GetEvaluateCatalogResponseContent

The governed objects an EvaluateMetrics call can name.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**entities** | [**List[EvaluateCatalogEntity]**](EvaluateCatalogEntity.md) | The namespace&#39;s entities. | 
**segments** | **List[object]** | The namespace&#39;s segments as stored, each with its &#x60;segmentId&#x60;. The optional &#x60;entity&#x60; names its unique readable member entity resolved from the scope; the stored scope stays unchanged. | 
**metrics** | **List[object]** | The namespace&#39;s metrics as stored, each with its &#x60;metricId&#x60; and &#x60;entities&#x60;: the readable canonical member entity names compatible with its dataset binding. None or several are not a unique binding. | 
**datasets** | **List[object]** | The namespace&#39;s datasets as stored: the fields segments compare and metrics measure. | [optional] 
**relationships** | **List[object]** | The namespace&#39;s relationships as stored: how a fact dataset reaches an entity&#39;s member dataset. | [optional] 
**metric_filter_fields** | [**List[EvaluateCatalogFilterField]**](EvaluateCatalogFilterField.md) | For each graph metric, the entity it aggregates over and each field in its &#x60;allowedFilters&#x60; that declares the class of its values (&#x60;entityClass&#x60;): what graph Tier 1 binds a value such as an app to. Absent when no graph metric has such a field. | [optional] 
**warnings** | [**List[EvaluateWarning]**](EvaluateWarning.md) | Advisory notes about the metrics as served. &#x60;shadowed_metric&#x60; means the metric store also holds a copy of the same name; this catalog still serves the governed copy. Absent when no notes apply. | [optional] 

## Example

```python
from coa_control_plane_server.models.get_evaluate_catalog_response_content import GetEvaluateCatalogResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of GetEvaluateCatalogResponseContent from a JSON string
get_evaluate_catalog_response_content_instance = GetEvaluateCatalogResponseContent.from_json(json)
# print the JSON string representation of the object
print(GetEvaluateCatalogResponseContent.to_json())

# convert the object into a dict
get_evaluate_catalog_response_content_dict = get_evaluate_catalog_response_content_instance.to_dict()
# create an instance of GetEvaluateCatalogResponseContent from a dict
get_evaluate_catalog_response_content_from_dict = GetEvaluateCatalogResponseContent.from_dict(get_evaluate_catalog_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


