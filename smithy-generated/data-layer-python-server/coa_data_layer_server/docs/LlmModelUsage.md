# LlmModelUsage

Provider-reported token totals for one exact model.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**model_id** | **str** | Bedrock model or inference-profile id. | 
**input_tokens** | **float** | Input tokens accumulated across calls to this model. | 
**output_tokens** | **float** | Output tokens accumulated across calls to this model. | 
**max_input_tokens_per_call** | **float** | Largest input-token count observed for a single call to this model. Downstream pricing uses this to detect unsupported long-context rates. | 

## Example

```python
from coa_data_layer_server.models.llm_model_usage import LlmModelUsage

# TODO update the JSON string below
json = "{}"
# create an instance of LlmModelUsage from a JSON string
llm_model_usage_instance = LlmModelUsage.from_json(json)
# print the JSON string representation of the object
print(LlmModelUsage.to_json())

# convert the object into a dict
llm_model_usage_dict = llm_model_usage_instance.to_dict()
# create an instance of LlmModelUsage from a dict
llm_model_usage_from_dict = LlmModelUsage.from_dict(llm_model_usage_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


