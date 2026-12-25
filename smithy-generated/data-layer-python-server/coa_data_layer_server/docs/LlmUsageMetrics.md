# LlmUsageMetrics

Provider-reported text-LLM usage incurred while answering one request. Model-level totals let downstream observability apply its own versioned pricing without coupling Serve deployments to AWS rate changes.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**input_tokens** | **float** | Input tokens across every accounted text-LLM call. | 
**output_tokens** | **float** | Output tokens across every accounted text-LLM call. | 
**per_model** | [**List[LlmModelUsage]**](LlmModelUsage.md) | Token totals grouped by the exact model id used for each call. | 
**complete** | **bool** | False when any call&#39;s usage was unknown or unfinished. | 

## Example

```python
from coa_data_layer_server.models.llm_usage_metrics import LlmUsageMetrics

# TODO update the JSON string below
json = "{}"
# create an instance of LlmUsageMetrics from a JSON string
llm_usage_metrics_instance = LlmUsageMetrics.from_json(json)
# print the JSON string representation of the object
print(LlmUsageMetrics.to_json())

# convert the object into a dict
llm_usage_metrics_dict = llm_usage_metrics_instance.to_dict()
# create an instance of LlmUsageMetrics from a dict
llm_usage_metrics_from_dict = LlmUsageMetrics.from_dict(llm_usage_metrics_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


