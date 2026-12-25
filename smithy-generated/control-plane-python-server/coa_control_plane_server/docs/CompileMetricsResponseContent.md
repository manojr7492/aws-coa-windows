# CompileMetricsResponseContent

The statement an EvaluateMetrics call would run, or the typed refusal it gets before execution.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**status** | [**EvaluateStatus**](EvaluateStatus.md) |  | 
**code** | **str** | The refusal code when &#x60;status&#x60; is &#x60;refused&#x60;, the one EvaluateMetrics returns for the same call. | [optional] 
**message** | **str** | For some refusals, e.g. &#x60;graph_source_unusable&#x60;: a plain-English reason that names the source and the fix. | [optional] 
**profile_version** | **str** | For a profile-limit refusal (&#x60;unsupported_read&#x60;, &#x60;unsupported_composition&#x60;): the version of the profile that imposed the limit. | [optional] 
**language** | [**CompiledQueryLanguage**](CompiledQueryLanguage.md) |  | [optional] 
**dialect** | **str** | The SQL dialect the statement is rendered in, on a SQL source (e.g. &#x60;POSTGRESQL&#x60;, &#x60;TRINO&#x60;). | [optional] 
**data_source_id** | **str** | The data source the statement would run on, on a SQL source. | [optional] 
**query** | **str** | The compiled statement, when &#x60;status&#x60; is &#x60;ok&#x60;: the statement EvaluateMetrics hands to its query engine. | [optional] 
**warnings** | [**List[EvaluateWarning]**](EvaluateWarning.md) | Advisory notes, as on EvaluateMetrics (&#x60;shadowed_metric&#x60;). | [optional] 

## Example

```python
from coa_control_plane_server.models.compile_metrics_response_content import CompileMetricsResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of CompileMetricsResponseContent from a JSON string
compile_metrics_response_content_instance = CompileMetricsResponseContent.from_json(json)
# print the JSON string representation of the object
print(CompileMetricsResponseContent.to_json())

# convert the object into a dict
compile_metrics_response_content_dict = compile_metrics_response_content_instance.to_dict()
# create an instance of CompileMetricsResponseContent from a dict
compile_metrics_response_content_from_dict = CompileMetricsResponseContent.from_dict(compile_metrics_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


