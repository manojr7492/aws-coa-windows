# DroppedResult

A Tier-2 result that was found but not used.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**tier** | **float** | The tier that produced the result (always 2). | [optional] 
**strategy** | **str** | The Tier-2 engine that produced the result, for example &#x60;nl_to_sql&#x60;, &#x60;nl_to_sparql&#x60;, &#x60;ontop&#x60; or &#x60;deep-reasoning&#x60;. | [optional] 
**confidence** | **float** | The engine&#39;s self-reported confidence in the result. | [optional] 
**threshold** | **float** | The confidence threshold the result fell below. | [optional] 
**row_count** | **float** | How many rows the result had, after the &#x60;maxResults&#x60; cap. | [optional] 
**truncated** | **bool** | Whether the rows were cut at the &#x60;maxResults&#x60; cap. | [optional] 
**query_used** | **str** | The SQL behind the result. Follows the same rule as &#x60;queryUsed&#x60;: returned only when &#x60;includeDebugInfo&#x60; is honoured for the caller (&#x60;viewSource&#x60;). | [optional] 
**sparql_generated** | **str** | The SPARQL behind the result (NL→SPARQL or Ontop). Follows the same rule as &#x60;sparqlGenerated&#x60;: returned only when &#x60;includeDebugInfo&#x60; is honoured for the caller (&#x60;viewOntology&#x60;). | [optional] 

## Example

```python
from coa_data_layer_server.models.dropped_result import DroppedResult

# TODO update the JSON string below
json = "{}"
# create an instance of DroppedResult from a JSON string
dropped_result_instance = DroppedResult.from_json(json)
# print the JSON string representation of the object
print(DroppedResult.to_json())

# convert the object into a dict
dropped_result_dict = dropped_result_instance.to_dict()
# create an instance of DroppedResult from a dict
dropped_result_from_dict = DroppedResult.from_dict(dropped_result_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


