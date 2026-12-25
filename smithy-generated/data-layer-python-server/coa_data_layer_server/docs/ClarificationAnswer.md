# ClarificationAnswer

A reply to a clarification.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | **str** | The &#x60;clarificationId&#x60; being answered. | 
**text** | **str** | The user&#39;s own answer, when they typed one instead of choosing an option. The request&#39;s &#x60;query&#x60; is then the original question. | [optional] 

## Example

```python
from coa_data_layer_server.models.clarification_answer import ClarificationAnswer

# TODO update the JSON string below
json = "{}"
# create an instance of ClarificationAnswer from a JSON string
clarification_answer_instance = ClarificationAnswer.from_json(json)
# print the JSON string representation of the object
print(ClarificationAnswer.to_json())

# convert the object into a dict
clarification_answer_dict = clarification_answer_instance.to_dict()
# create an instance of ClarificationAnswer from a dict
clarification_answer_from_dict = ClarificationAnswer.from_dict(clarification_answer_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


